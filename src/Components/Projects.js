import React from 'react';
import './Projects.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import '@fortawesome/fontawesome-free/css/all.min.css';

// Import the images
import Image1 from '../Images/Image-1.png';
import Image2 from '../Images/Image-2.png';
import Image3 from '../Images/Image-3.png';

function Projects() {
    return (
        <div className="projects-container my-5">
            <div className="text-center mb-5">
                <h1 className="projects-heading">Projects</h1>
            </div>

            {/* Project 1 */}
            <div className="row mb-5 align-items-start virat-kohli-quiz project-box">
                <div className="col-lg-6">
                    <h2 className="project-title">Virat Kohli Quiz</h2>
                    <p className="project-description">
                        I have developed a Virat Kohli Quiz website using HTML, CSS, and JavaScript. Users have to choose an option; each correct answer will be marked in vibrant green color, while the incorrect options are highlighted in bold red color.
                    </p>
                    <p className="project-description">
                        This project demonstrates my passion for cricket and my proficiency in web development, allowing users to engage in an interactive way.
                    </p>
                </div>
                <div className="col-lg-6 text-center">
                    <img src={Image1} alt="Virat Kohli Quiz" className="img-fluid project-image" />
                </div>
                <div className="button-wrapper text-center col-12">
                    <a href="https://virat-kohli-quiz.netlify.app/" target="_blank" rel="noopener noreferrer" className="btn btn-demo me-2">
                        <i className="fas fa-desktop"></i> Demo
                    </a>
                    <a href="https://github.com/Karthik0285/Virat-Kohli-Quiz" target="_blank" rel="noopener noreferrer" className="btn btn-code">
                        <i className="fas fa-code"></i> View Code
                    </a>
                </div>
            </div>

            {/* Project 2 */}
            <div className="row mb-5 align-items-start icc-odi-world-cup project-box">
                <div className="col-lg-6">
                    <h2 className="project-title">ICC ODI World Cup</h2>
                    <p className="project-description">
                        I've developed a dynamic cricket team showcase website using HTML, CSS, and JavaScript. Users can explore teams like India, England, Australia, and Bangladesh with real-time updates featuring team logos, official colours, prominent players, and cricketing histories.
                    </p>
                    <p className="project-description">
                        This project showcases my web development skills and offers a platform for users to discover and learn about their favorite teams.
                    </p>
                </div>
                <div className="col-lg-6 text-center">
                    <img src={Image2} alt="ICC ODI World Cup" className="img-fluid project-image" />
                </div>
                <div className="button-wrapper text-center col-12">
                    <a href="https://icc-mens-odi-world-cup-2023.netlify.app/" target="_blank" rel="noopener noreferrer" className="btn btn-demo me-2">
                        <i className="fas fa-desktop"></i> Demo
                    </a>
                    <a href="https://github.com/Karthik0285/ICC-ODI-World-Cup-2023" target="_blank" rel="noopener noreferrer" className="btn btn-code">
                        <i className="fas fa-code"></i> View Code
                    </a>
                </div>
            </div>

            {/* Project 3 */}
            <div className="row mb-5 align-items-start karthik-playlist project-box">
                <div className="col-lg-6">
                    <h2 className="project-title">Karthik's Playlist</h2>
                    <p className="project-description">
                        I have successfully built a music playlist using HTML, CSS, and JavaScript. This allows users to play their chosen songs. They can click the "Next" button to skip the current song or the "Previous" button to go back in the playlist.
                    </p>
                    <p className="project-description">
                        Users have the option to click the 'shuffle' button to randomize the playlist. This creates a dynamic listening experience for the users. The playlist also features convenient options for replaying songs and adjusting the volume.
                    </p>
                </div>
                <div className="col-lg-6 text-center">
                    <img src={Image3} alt="Karthik's Playlist" className="img-fluid project-image" />
                </div>
                <div className="button-wrapper text-center col-12">
                    <a href="https://karthiks-playlist.netlify.app/" target="_blank" rel="noopener noreferrer" className="btn btn-demo me-2">
                        <i className="fas fa-desktop"></i> Demo
                    </a>
                    <a href="https://github.com/Karthik0285/Karthiks-Playlist" target="_blank" rel="noopener noreferrer" className="btn btn-code">
                        <i className="fas fa-code"></i> View Code
                    </a>
                </div>
            </div>
        </div>
    );
}

export default Projects;