import React from "react";
import "./App.css";

export default function Profile() {
  return (
    <div className="profile-container">
      <img
        src="/1RV24CD034.jpg"
        alt="profile"
        className="profile-image"
      />

      <h2 className="profile-name">Mukesh P Muthukumar</h2>
      <br />
      <p className="profile-role">Aspiring Web Developer & Coder</p>
      <br />
      <br />
      <div className="profile-info">
        <p><strong>Email Address:</strong> mukeshp.muthukumar@gmail.com</p>
        <p><strong>Residence:</strong> Bangalore, India</p>
        <p><strong>College:</strong> RV College of Engineering</p>
        <p><strong>Branch:</strong> CS - Data Science (CD)</p>
        <br />
        <br />
        <p><strong>About Me</strong></p>
        <p>I am an aspiring coder pursuing a degree in Data Science in my second year. I am very curious to learn new things and am a very fast and eager learner</p>
        <br />
        <br />
        <p><strong>My Skills</strong></p>
        <ul className="list">
          <li>Basics of Python</li>
          <li>Basics of C</li>
          <li>DSA in C++</li>
          <li>WebDev Projects (HTML,CSS and JavaScript)</li>
        </ul>
      </div>

      <button className="profile-button">
        Contact Me
      </button>
    </div>
  );
}

