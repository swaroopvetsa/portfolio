export default function Skills() {
  const skills = [
    "Python", "JavaScript", "React",
    "HTML", "CSS", "MySQL",
    "MongoDB", "Git & GitHub"
  ];

  return (
    <section id="skills" className="section">
      <h2>Skills</h2>
      <div className="skills-grid">
        {skills.map((skill, i) => (
          <div key={i} className="skill-card">{skill}</div>
        ))}
      </div>
    </section>
  );
}
