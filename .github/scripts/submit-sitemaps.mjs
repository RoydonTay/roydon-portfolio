import crypto from "node:crypto";
import fs from "node:fs";

const GOOGLE_TOKEN_URL = "https://oauth2.googleapis.com/token";
const GSC_SCOPE = "https://www.googleapis.com/auth/webmasters";
const GSC_SITEMAPS_BASE = "https://www.googleapis.com/webmasters/v3/sites";
const INDEXNOW_ENDPOINT = "https://api.indexnow.org/indexnow";

function resolveSiteUrl() {
  const fromEnv = (process.env.SITE_URL || "").trim().replace(/\/+$/, "");
  if (fromEnv) return fromEnv;

  const raw = fs
    .readFileSync("wrangler.jsonc", "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "")
    .replace(/,\s*([}\]])/g, "$1");
  const cfg = JSON.parse(raw);
  if (!cfg.name) {
    throw new Error("Missing SITE_URL env var and could not read 'name' from wrangler.jsonc");
  }
  return `https://${cfg.name}.roydontay21.workers.dev`;
}

function base64Url(input) {
  return Buffer.from(input)
    .toString("base64")
    .replace(/=/g, "")
    .replace(/\+/g, "-")
    .replace(/\//g, "_");
}

function unescapeXml(text) {
  return text
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'");
}

function extractSitemapUrls(sitemapXml) {
  const urls = [];
  const matches = sitemapXml.matchAll(/<loc>([\s\S]*?)<\/loc>/gi);
  for (const match of matches) {
    const url = unescapeXml(match[1].trim());
    if (url) urls.push(url);
  }
  return Array.from(new Set(urls));
}

async function fetchTextOrThrow(url) {
  const res = await fetch(url, {
    headers: { "User-Agent": "roydon-portfolio-sitemap-submitter/1.0" },
  });
  const body = await res.text();
  if (!res.ok) {
    throw new Error(`GET ${url} failed with ${res.status}: ${body.slice(0, 300)}`);
  }
  return body;
}

async function getGoogleAccessToken(serviceAccount) {
  if (!serviceAccount.client_email || !serviceAccount.private_key) {
    throw new Error("GCP_SA_KEY JSON is missing client_email or private_key");
  }

  const now = Math.floor(Date.now() / 1000);
  const header = base64Url(JSON.stringify({ alg: "RS256", typ: "JWT" }));
  const claimSet = base64Url(
    JSON.stringify({
      iss: serviceAccount.client_email,
      scope: GSC_SCOPE,
      aud: GOOGLE_TOKEN_URL,
      iat: now,
      exp: now + 3600,
    }),
  );

  const unsignedJwt = `${header}.${claimSet}`;
  const signature = crypto
    .createSign("RSA-SHA256")
    .update(unsignedJwt)
    .sign(serviceAccount.private_key, "base64url");
  const assertion = `${unsignedJwt}.${signature}`;

  const tokenRes = await fetch(GOOGLE_TOKEN_URL, {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    }),
  });

  const tokenData = await tokenRes.json().catch(() => ({}));
  if (!tokenRes.ok || !tokenData.access_token) {
    throw new Error(
      `Failed to obtain Google OAuth token (${tokenRes.status}): ${JSON.stringify(tokenData)}`,
    );
  }

  return tokenData.access_token;
}

async function submitToGsc(accessToken, propertyUrl, feedUrl) {
  const endpoint = `${GSC_SITEMAPS_BASE}/${encodeURIComponent(propertyUrl)}/sitemaps/${encodeURIComponent(feedUrl)}`;
  const res = await fetch(endpoint, {
    method: "PUT",
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    const errBody = await res.text();
    throw new Error(
      `GSC submit failed for ${feedUrl} on property ${propertyUrl} (${res.status}): ${errBody}`,
    );
  }

  console.log(`[GSC] Submitted: ${feedUrl} (property: ${propertyUrl})`);
}

async function submitToIndexNow(siteUrl, indexNowKey, urls) {
  if (!urls.length) {
    console.log("[IndexNow] No URLs found in sitemap; skipping.");
    return;
  }

  const keyLocation = `${siteUrl}/indexnow-key.txt`;
  const hostedKey = (await fetchTextOrThrow(keyLocation)).trim();
  if (hostedKey !== indexNowKey) {
    throw new Error(
      `[IndexNow] Key mismatch at ${keyLocation}. Ensure INDEXNOW_KEY matches in both Cloudflare Workers and GitHub Secrets.`,
    );
  }

  const host = new URL(siteUrl).host;
  const res = await fetch(INDEXNOW_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({
      host,
      key: indexNowKey,
      keyLocation,
      urlList: urls,
    }),
  });

  if (res.status !== 200 && res.status !== 202) {
    const errBody = await res.text();
    throw new Error(`[IndexNow] Submission failed (${res.status}): ${errBody}`);
  }

  console.log(`[IndexNow] Submitted ${urls.length} URL(s) (HTTP ${res.status}).`);
}

async function main() {
  const siteUrl = resolveSiteUrl();
  const gscPropertyUrl = (process.env.GSC_PROPERTY_URL || `${siteUrl}/`).trim();
  const sitemapUrl = `${siteUrl}/sitemap.xml`;
  const feedUrl = `${siteUrl}/feed.xml`;

  console.log(`Site URL: ${siteUrl}`);
  console.log(`GSC Property: ${gscPropertyUrl}`);

  const sitemapXml = await fetchTextOrThrow(sitemapUrl);
  const feedXml = await fetchTextOrThrow(feedUrl);
  const sitemapUrls = extractSitemapUrls(sitemapXml);

  if (!sitemapXml.includes("<urlset") || sitemapUrls.length === 0) {
    throw new Error(`Invalid or empty sitemap returned from ${sitemapUrl}`);
  }
  if (!feedXml.includes("<feed")) {
    throw new Error(`Invalid Atom feed returned from ${feedUrl}`);
  }

  console.log(`Verified ${sitemapUrl} (${sitemapUrls.length} URLs) and ${feedUrl}.`);

  const rawSaKey = (process.env.GCP_SA_KEY || "").trim();
  if (!rawSaKey) {
    throw new Error(
      "Missing GCP_SA_KEY secret. Add your Google Cloud Service Account JSON key in GitHub repository secrets.",
    );
  }

  const serviceAccount = JSON.parse(rawSaKey);
  const accessToken = await getGoogleAccessToken(serviceAccount);

  await submitToGsc(accessToken, gscPropertyUrl, sitemapUrl);
  await submitToGsc(accessToken, gscPropertyUrl, feedUrl);

  const indexNowKey = (process.env.INDEXNOW_KEY || "").trim();
  if (indexNowKey) {
    await submitToIndexNow(siteUrl, indexNowKey, sitemapUrls);
  } else {
    console.log("[IndexNow] INDEXNOW_KEY secret not set; skipping IndexNow submission.");
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
