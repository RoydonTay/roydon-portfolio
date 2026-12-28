export default function EducationSection() {
  return (
    <section className="home-section" id="education" aria-labelledby="education-title">
      <div className="home-section__head">
        <h2 className="home-section__title" id="education-title">
          Education
        </h2>
      </div>
      <div className="liner-row">
        <p className="liner-row__body">
          <span className="liner-row__org">NUS</span>
          <span className="liner-row__sep" aria-hidden="true">
            ·
          </span>
          B.Sc. Data Science &amp; Analytics, Minor in CS{" "}
          <span className="liner-row__sep" aria-hidden="true">
            ·
          </span>
          GPA <span className="liner-row__gpa num">4.58 / 5.00</span>
        </p>
        <time className="liner-row__period">Aug 2023–Present</time>
      </div>
    </section>
  );
}
