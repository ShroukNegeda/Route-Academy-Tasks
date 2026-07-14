import Divider from "../components/Divider/Divider.jsx";
import "../components/Divider/Divider.css";

export default function About() {
  return (
   <section className="about-section">
      <div className="container">
      <h2 className="about-title">ABOUT COMPONENT</h2>
      <Divider/>
      <div className="about-text">
          <p>
            Freelancer is a free bootstrap theme created by Route. The download
            includes the complete source files including HTML, CSS, and
            JavaScript as well as optional SASS stylesheets for easy
            customization.
          </p>

          <p>
            Freelancer is a free bootstrap theme created by Route. The download
            includes the complete source files including HTML, CSS, and
            JavaScript as well as optional SASS stylesheets for easy
            customization.
          </p>
        </div>

      </div>
    </section>
  );
}