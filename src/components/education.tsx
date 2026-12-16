export function Education() {
  const certifications = [
    {
      name: "Full Stack Software Developer",
      issuer: "IBM / Coursera",
      href: "https://www.coursera.org/account/accomplishments/specialization/5SFM8DFYF42P",
    },
    {
      name: "Back-End Developer",
      issuer: "Meta / Coursera",
      href: "https://www.coursera.org/account/accomplishments/specialization/NN9JFTR8M3D8",
    },
    {
      name: "Front-End Developer",
      issuer: "Meta / Coursera",
      href: "https://www.coursera.org/account/accomplishments/specialization/WV4TQ6TLE7Y6",
    },
    {
      name: "AWS Fundamentals",
      issuer: "AWS / Coursera",
      href: "https://www.coursera.org/account/accomplishments/specialization/790A6Q46ZUY6",
    },
  ];

  return (
    <section id="education" className="wrap content">
      <h2>Education</h2>

      <div className="ledger">
        <div className="experience-item">
          <div className="experience-head">
            <span className="role">
              University of the People — Bachelor of Science in Computer Science
            </span>
            <span className="date">2021 — 2024</span>
          </div>
          <p className="education">
            Academic Credentials · Completed · CGPA 3.67 / 4.0 · Online,
            Self-Directed
          </p>
        </div>

        <div className="experience-item">
          <div className="experience-head">
            <span className="role">Certifications</span>
          </div>
          <ul className="experience-points">
            {certifications.map((cert) => (
              <li key={cert.name}>
                <a
                  href={cert.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-link"
                >
                  {cert.name} ↗
                </a>{" "}
                — {cert.issuer}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
