import { education } from "../data";

export default function Education() {
  const { school, degree, when, courses, certificate } = education;
  return (
    <section id="education" className="section">
      <h2 className="section-title">Education</h2>
      <div className="section-body involvement-list">
        <div className="involvement-item">
          <h3>{school}</h3>
          <p className="involvement-org">
            {degree}. {when}.
          </p>
          <ul className="tag-row course-row">
            {courses.map((course) => (
              <li key={course} className="tag">
                {course}
              </li>
            ))}
          </ul>
        </div>
        <div className="involvement-item">
          <h3>{certificate.name}</h3>
          <p className="involvement-org">{certificate.org}</p>
          <p className="involvement-detail">{certificate.detail}</p>
        </div>
      </div>
    </section>
  );
}
