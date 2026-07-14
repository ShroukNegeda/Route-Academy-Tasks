import React from 'react';

function Footer() {
  return (
  <footer class="footer">
  <div class="footer-container">
      
    <div class="footer-box">
      <h3>LOCATION</h3>
      <p>2215 John Daniel Drive</p>
      <p>Clark, MO 65243</p>
    </div>

    <div class="footer-box">
      <h3>AROUND THE WEB</h3>
      <div class="social">
        <a href="#"><i class="fa-brands fa-facebook"></i></a>
        <a href="#"><i class="fa-brands fa-twitter"></i></a>
        <a href="#"><i class="fa-brands fa-linkedin-in"></i></a>
        <a href="#"><i class="fa-solid fa-globe"></i></a>
      </div>
    </div>

    <div class="footer-box">
      <h3>ABOUT FREELANCER</h3>
      <p>Freelance is a free to use, licensed Bootstrap theme created by Route</p>
    </div>

  </div>

  <div class="copy">
    Copyright © Your Website 2021
  </div>
</footer>
  );
}

export default Footer;