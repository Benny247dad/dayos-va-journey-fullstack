import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import "./Home.css";

const Home = ({ onShowModal }) => {
  return (
    <div className="home-container">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>Dayo's VA Journey | Home</title>
        <meta
          name="description"
          content="Follow Dayo’s 100-day journey to becoming a professional Virtual Assistant. Daily milestones, lessons learned, and motivation for your own path."
        />
      </Helmet>

      {/* Hero Section */}
      <section className="hero">
        <h1>
          Follow My 100-Day Journey to Becoming a Skilled Virtual Assistant
        </h1>
        <p>
          I’m documenting my growth step by step—sharing lessons, wins, and
          setbacks. Whether you’re curious about virtual assistants or walking
          the same path, this space is for you.
        </p>
        <div className="cta-buttons">
          <Link to="/journey" className="cta-button cta-button-primary">
            See My Daily Progress
          </Link>
          <button
            type="button"
            className="cta-button cta-button-secondary"
            onClick={onShowModal}
            aria-label="Start your own VA journey"
          >
            Start Your Own Journey
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="features">
          <article className="feature-card">
            <h3>Daily Progress Tracker</h3>
            <p>See my 100-day progress unfold in real time.</p>
          </article>
          <article className="feature-card">
            <h3>Motivation That Lasts</h3>
            <p>
              Follow milestones that keep me accountable (and maybe inspire you
              too).
            </p>
          </article>
          <article className="feature-card">
            <h3>A Supportive Community</h3>
            <p>
              Connect with others on similar journeys. Share, learn, and grow
              together.
            </p>
          </article>
        </div>
      </section>
    </div>
  );
};

export default Home;
