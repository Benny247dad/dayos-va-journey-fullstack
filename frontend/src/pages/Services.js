import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";
import "./Services.css";

const Services = () => {
  return (
    <main className="services-container page-container">
      {/* SEO Meta Tags */}
      <Helmet>
        <title>Dayo's Services | Skills</title>
        <meta
          name="description"
          content="Discover the essential skills Dayo is building to become a professional Virtual Assistant—email management, research, scheduling, and more."
        />
      </Helmet>

      {/* Intro */}
      <section className="services-intro">
        <h2 className="section-headline">
          What Skills Am I Building as a Virtual Assistant?
        </h2>
        <p className="section-subtext">
          I’m learning the exact skills businesses look for in a reliable VA.
          Here’s what I’m focusing on and how each one creates value.
        </p>
      </section>

      {/* Services Grid */}
      <section className="services-grid">
        <article className="service-card">
          <h3>Email & Calendar Management</h3>
          <p>Keep inboxes clean and schedules organized.</p>
        </article>

        <article className="service-card">
          <h3>Research & Data Entry</h3>
          <p>Gather accurate information so clients make informed decisions.</p>
        </article>

        <article className="service-card">
          <h3>Social Media Support</h3>
          <p>Help manage content scheduling and community engagement.</p>
        </article>

        <article className="service-card">
          <h3>Client Communication</h3>
          <p>Ensure professional, timely responses to inquiries.</p>
        </article>

        <article className="service-card">
          <h3>Project Assistance</h3>
          <p>Support ongoing projects with structure, tracking, and follow-up.</p>
        </article>
      </section>

      {/* CTA */}
      <div className="text-center services-cta">
        <Link
          to="/about"
          className="cta-button cta-button-primary"
          aria-label="Follow Dayo’s journey or connect for collaboration"
        >
          Follow my journey as I sharpen these skills — or reach out if you’d
          like to collaborate when I’m ready.
        </Link>
      </div>
    </main>
  );
};

export default Services;