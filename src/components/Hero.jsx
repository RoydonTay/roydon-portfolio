"use client";

import headshotPlaceholder from "../assets/image.jpeg";
import { ArrowUpRight } from "./Icons.jsx";

const links = {
  github: "https://github.com/RoydonTay",
  linkedin: "https://www.linkedin.com/in/roydon-tay/",
};

export default function Hero() {
  const headshotSrc =
    typeof headshotPlaceholder === "string" ? headshotPlaceholder : headshotPlaceholder.src;

  return (
    <section className="intro" id="top" aria-labelledby="intro-title">
      <div className="intro__top">
        <figure className="intro__portrait">
          <img
            src={headshotSrc}
            alt="Roydon Tay Kaiying"
            width="400"
            height="400"
            fetchPriority="high"
            onError={(event) => event.currentTarget.remove()}
          />
        </figure>
        <h1 className="intro__name" id="intro-title">
          Roydon Tay Kaiying
        </h1>
        <div className="intro__body">
          <p className="intro__bio">
            AI/ML builder and researcher working on LLM agents, semantic retrieval, and
            recommender models, turning research into evaluated systems.
          </p>
          <div className="intro__links" aria-label="External profiles">
            <a
              className="intro__link"
              href={links.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>GitHub</span>
              <ArrowUpRight />
            </a>
            <a
              className="intro__link"
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>LinkedIn</span>
              <ArrowUpRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
