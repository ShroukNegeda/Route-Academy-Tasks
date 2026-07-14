import { useState } from "react";
import Divider from "../components/Divider/Divider.jsx";
import "../components/Divider/Divider.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPlus } from "@fortawesome/free-solid-svg-icons";


export default function Portfolio() {
  const [selectedImg, setSelectedImg] = useState(null);

  const images = [
    "./src/assets/images/poert1.png",
    "./src/assets/images/port2.png",
    "./src/assets/images/port3.png",
    "./src/assets/images/poert1.png",
    "./src/assets/images/port2.png",
    "./src/assets/images/port3.png",
  ];

  return (
    <div className="page portfolio">
      <h2>PORTFOLIO COMPONENT</h2>
      <Divider />

      <div className="portfolio-grid">
        {images.map((img, index) => (
          <div
            key={index}
            className="portfolio-item"
            onClick={() => setSelectedImg(img)}
          >
            <img src={img} alt="" />
            <div className="plus">
              <FontAwesomeIcon icon={faPlus} />
            </div>
          </div>
        ))}
      </div>

      {selectedImg && (
        <div className="modal" onClick={() => setSelectedImg(null)}>
          <img src={selectedImg} alt="preview" />
        </div>
      )}
    </div>
  );
}