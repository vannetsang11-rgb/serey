import "./Pages.css";

function About() {
  return (
    <div className="page">
      <h2>About Me</h2>

      <section>
        <h3>Personal Data</h3>
        <ul>
          <li><strong>Date of Birth:</strong> 16 July 2006</li>
          <li><strong>Place of Birth:</strong> Phnom Penh</li>
          <li><strong>Nationality:</strong> Cambodian</li>
          <li><strong>Marital Status:</strong> Single</li>
        </ul>
      </section>

      <section>
        <h3>Education</h3>
        <ul>
          <li>Western University — Bachelor of Computer Science (2025–Present)</li>
          <li>Baktouk High School (2019–2024)</li>
          <li>Stanford American School (2019–2024)</li>
          <li>Sovannaphumi School (2012–2019)</li>
          <li>Mittapheab Primary School (2012–2019)</li>
        </ul>
      </section>

      <section>
        <h3>Skills</h3>
        <ul>
          <li>Typing in Khmer and English</li>
          <li>Microsoft Outlook, Word, Excel (basic)</li>
          <li>Team Adaptability, Customer Service, Public Speaking</li>
        </ul>
      </section>

      <section>
        <h3>Languages</h3>
        <ul>
          <li>Khmer (Native)</li>
          <li>English (Advanced)</li>
          <li>Chinese (Fair)</li>
        </ul>
      </section>
    </div>
  );
}

export default About;
