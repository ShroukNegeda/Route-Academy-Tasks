import Divider from "../components/Divider/Divider.jsx";
import "../components/Divider/Divider.css";

export default function Contact() {
  return (
    <div className="contact-section page">
      <h2 className="contact-title">CONTACT SECTION</h2>
      <Divider/>

      <form className="contact-form">

        <div className="floating-input">
          <input type="text" placeholder=" " required />
          <label>User Name</label>
        </div>

        <div className="floating-input">
          <input type="number" placeholder=" " required />
          <label>User Age</label>
        </div>

        <div className="floating-input">
          <input type="email" placeholder=" " required />
          <label>User Email</label>
        </div>

        <div className="floating-input">
          <input type="password" placeholder=" " required />
          <label>User Password</label>
        </div>

        <button className="send-btn">send Message</button>

      </form>
    </div>
  );
}