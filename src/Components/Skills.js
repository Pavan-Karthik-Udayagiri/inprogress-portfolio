import React from 'react';
import './Skills.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import {
  FaHtml5, FaCss3Alt, FaBootstrap, FaJs, FaReact,
  FaNodeJs, FaPython, FaAws, FaDatabase, FaGit,
  FaGithub, FaFileExcel
} from 'react-icons/fa';
import {
  SiJquery, SiExpress, SiMongodb, SiPostman, SiRedux, SiSass
} from 'react-icons/si';

const Skills = () => {
  return (
    <section className="Skills-container mt-5" id="skills">
      <h1 id="Skills-Heading" className="text-center mb-4">Skills</h1>

      <div className="row justify-content-center">

        {/* Front End Skills */}
        <div className="col-12 col-md-4 mb-4">
          <h2 className="front-end-heading">Front End</h2>
          <div className="front-end-box">
            <div className="skills-grid">
              <div className="skill-item" id="HTML" aria-label="HTML Skill">
                <FaHtml5 size={65} />
                <p>HTML</p>
              </div>
              <div className="skill-item" id="CSS" aria-label="CSS Skill">
                <FaCss3Alt size={65} />
                <p>CSS</p>
              </div>
              <div className="skill-item" id="SASS" aria-label="SASS Skill">
                <SiSass size={65} />
                <p>SASS</p>
              </div>
              <div className="skill-item" id="BOOTSTRAP" aria-label="Bootstrap Skill">
                <FaBootstrap size={65} />
                <p>Bootstrap</p>
              </div>
              <div className="skill-item" id="JAVASCRIPT" aria-label="JavaScript Skill">
                <FaJs size={65} />
                <p>JavaScript</p>
              </div>
              <div className="skill-item" id="JQUERY" aria-label="jQuery Skill">
                <SiJquery size={65} />
                <p>jQuery</p>
              </div>
              <div className="skill-item" id="REACT" aria-label="React Skill">
                <FaReact size={65} />
                <p>React.js</p>
              </div>
              <div className="skill-item" id="REDUX" aria-label="Redux Skill">
                <SiRedux size={65} />
                <p>Redux</p>
              </div>
            </div>
          </div>
        </div>

        {/* Back End Skills */}
        <div className="col-12 col-md-4 mb-4">
          <h2 className="back-end-heading">Back End</h2>
          <div className="back-end-box">
            <div className="skills-grid">
              <div className="skill-item" id="PYTHON" aria-label="Python Skill">
                <FaPython size={65} />
                <p>Python</p>
              </div>
              <div className="skill-item" id="NODE" aria-label="Node.js Skill">
                <FaNodeJs size={65} />
                <p>Node.js</p>
              </div>
              <div className="skill-item" id="EXPRESS" aria-label="Express Skill">
                <SiExpress size={65} />
                <p>Express.js</p>
              </div>
              <div className="skill-item" id="MONGODB" aria-label="MongoDB Skill">
                <SiMongodb size={65} />
                <p>MongoDB</p>
              </div>
            </div>
          </div>
        </div>

        {/* Miscellaneous Skills */}
        <div className="col-12 col-md-4 mb-4">
          <h2 className="misc-heading">Misc.</h2>
          <div className="misc-box">
            <div className="skills-grid">
              <div className="skill-item" id="AWS" aria-label="AWS Skill">
                <FaAws size={65} />
                <p>AWS</p>
              </div>
              <div className="skill-item" id="SQL" aria-label="SQL Skill">
                <FaDatabase size={65} />
                <p>SQL</p>
              </div>
              <div className="skill-item" id="GIT" aria-label="Git Skill">
                <FaGit size={65} />
                <p>Git</p>
              </div>
              <div className="skill-item" id="GITHUB" aria-label="GitHub Skill">
                <FaGithub size={65} />
                <p>GitHub</p>
              </div>
              <div className="skill-item" id="POSTMAN" aria-label="Postman Skill">
                <SiPostman size={65} />
                <p>Postman</p>
              </div>
              <div className="skill-item" id="EXCEL" aria-label="Excel Skill">
                <FaFileExcel size={65} />
                <p>Excel</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default Skills;