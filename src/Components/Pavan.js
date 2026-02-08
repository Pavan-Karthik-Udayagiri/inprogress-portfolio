import React from 'react';
import './Pavan.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import me from '../Images/me.png';

function Pavan() {
  return (
    <section id="Pavan" className="container my-5" aria-label="Introduction Section">
      <div className="text-center">
        <img
          className="img-thumbnail"
          src={me}
          alt="Portrait of Pavan Karthik"
          loading="lazy"
          width="250"
          height="250"
        />
      </div>

      <header className="text-center mt-4">
        <h1 id="Intro">
          Hey, I'm <span className="highlight-name">Pavan Karthik</span>
        </h1>
      </header>

      <article className="information mt-4">
        <p className="text">
          I'm a <strong>Frontend Developer</strong> based in Bangalore with over <strong>3 years of experience</strong> building responsive, user-friendly web applications. My journey began at <strong>Pearson</strong> as an <strong>SAP Hybris Developer</strong>, where I worked on enhancing e-commerce platforms. This sparked my interest in web development, leading me to master technologies like <strong>HTML</strong>, <strong>CSS</strong>, <strong>Bootstrap</strong>, <strong>JavaScript</strong>, and <strong>React.js</strong> to create dynamic user interfaces. I focus on writing clean, maintainable code and delivering seamless digital experiences that align with user needs and business goals.
        </p>
        <p className="text">
          Outside of tech, I enjoy <strong>exploring new places</strong>, <strong>playing games</strong>, <strong>trying out different recipes</strong>, <strong>watching movies</strong>, and spending <strong>quality time with my family and friends</strong>. These moments help me recharge and bring fresh creativity to my work.
        </p>
      </article>
    </section>
  );
}

export default Pavan;