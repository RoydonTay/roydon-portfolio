import { experiences } from "../content/experiences.js";

export default function ExperienceSection() {
  return (
    <section className="home-section" id="experience" aria-labelledby="experience-title">
      <div className="home-section__head">
        <h2 className="home-section__title" id="experience-title">
          Experience
        </h2>
      </div>
      <ul className="liner-list">
        {experiences.map((experience) => (
          <li className="liner-row" key={`${experience.company}-${experience.role}`}>
            <p className="liner-row__body">
              <span className="liner-row__org">{experience.company}</span>
              <span className="liner-row__sep" aria-hidden="true">
                ·
              </span>
              <span className="liner-row__role">{experience.role}:</span>{" "}
              {experience.oneLiner}
              {experience.paperLink ? (
                <>
                  <a
                    className="liner-row__link"
                    href={experience.paperLink.href}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {experience.paperLink.label}
                  </a>
                  {experience.paperLink.suffix}
                </>
              ) : null}
            </p>
            <time className="liner-row__period">{experience.period}</time>
          </li>
        ))}
      </ul>
    </section>
  );
}
