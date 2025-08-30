import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async"; // Use react-helmet-async for consistency
import dayoProfile from "../assets/dayo-profile.jpg";
import "./About.css";

const About = () => {
  return (
    <div className="about-container page-container">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>Dayo's VA Journey | About</title>
        <meta
          name="description"
          content="Meet Dayo, the creator behind the 100-day VA journey. Discover the motivation behind the project and the vision for the future."
        />
      </Helmet>

      {/* About Section */}
      <section className="about-section">
        <img
          src={dayoProfile}
          alt="Dayo, creator of the 100-day Virtual Assistant journey"
          className="about-image"
        />

        <h2 className="section-headline">Who’s Behind This Journey?</h2>

        <p>
          Hi, I’m <strong>Dayo</strong>—a final-year student passionate about
          building a career in the digital world. I started this project because
          I wanted accountability. By committing to 100 days of learning and
          practice, I’ll grow into a professional Virtual Assistant ready to
          help businesses thrive.
        </p>

        <p>
          This site is both my progress tracker and my open diary. My hope? That
          it inspires others to set bold challenges for themselves—and maybe
          even join me on this path.
        </p>

        <Link
          to="/journey"
          className="cta-button cta-button-primary"
          aria-label="See Dayo’s journey progress"
        >
          See how far I’ve come →
        </Link>
      </section>
    </div>
  );
};

export default About;