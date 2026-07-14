import Divider from "../components/Divider/Divider.jsx";
import "../components/Divider/Divider.css";

export default function Home() {
  return (
    <div className="home">
      <div className="hero-box">
        <img src="./src/assets/images/avataaars.svg" className="avatar-img" />
        <h1>START FRAMEWORK</h1>
        <Divider />
        <p>Graphic Artist - Web Designer - Illustrator</p>
      </div>
    </div>
  );
}