import "./Pages.css";

function Resume() {
  return (
    <div className="page">
      <h2>Resume</h2>

      <section>
        <h3>Work Experience</h3>

        <div className="entry">
          <h4><i className="bi bi-bank"></i> Client Service Advisor — ABA Bank</h4>
          <p className="dates">January – May 2026</p>
          <p>Helped customers with daily banking services and digital banking support.</p>
        </div>

        <div className="entry">
          <h4><i className="bi bi-bag"></i> Retail Associate — Charles & Keith, AEON 1</h4>
          <p className="dates">March – July 2025</p>
          <p>Assisted customers, handled cashier duties, and maintained store displays.</p>
        </div>
      </section>

      <section>
        <h3><i className="bi bi-trophy"></i> Achievements</h3>
        <p>2nd & 3rd Place, Public Speaking Competition; 3rd Place, Grammar Competition — Stanford American School (2023)</p>
      </section>

      <section>
        <h3><i className="bi bi-heart"></i> Volunteering</h3>
        <p>Phka Pop Up (event management) and Women Entrepreneurship Development Center (support crew)</p>
      </section>
    </div>
  );
}

export default Resume;
