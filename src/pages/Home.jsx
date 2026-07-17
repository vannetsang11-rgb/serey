import "./Pages.css";
import profilePic from "../assets/profile.svg";

function Home() {
  return (
    <div className="page hero">
      <img src={profilePic} alt="Top Sokserey" className="hero-photo" />
      <h1>Top Sokserey</h1>
      <p className="subtitle">Computer Science Student | Phnom Penh, Cambodia</p>
      <p>
        Welcome to my portfolio! I'm currently studying Bachelor of Computer
        Science at Western University. I have experience in retail and
        client service, and I'm learning web development.
      </p>
    </div>
  );
}

export default Home;
