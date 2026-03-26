import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My Education <span>&</span>
          <br /> Journey
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>HND Computing / Animation</h4>
                <h5>Endinburgh College</h5>
              </div>
              <h3>2023</h3>
            </div>
            <p>
              Studied animation, video editing, HTML, and CSS. Built foundational
              knowledge in digital media and basic web development.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Web & Mobile Development</h4>
                <h5>Edinburgh Napier University</h5>
              </div>
              <h3>2024</h3>
            </div>
            <p>
              Developed frontend and mobile applications. Gained experience in
              JavaScript frameworks and database systems using SQL.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Digital Business & UX Design</h4>
                <h5>Edinburgh Napier University</h5>
              </div>
              <h3>2025</h3>
            </div>
            <p>
              Studied digital business environments and 3D modelling. Worked on
              group projects using Figma, focusing on UI/UX design and
              collaborative development.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Final Year & Honours Project</h4>
                <h5>Edinburgh Napier University</h5>
              </div>
              <h3>Current</h3>
            </div>
            <p>
              Working on experimental design and an honours project. Building
              advanced web applications with a focus on interactive design,
              animation, and modern web technologies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
