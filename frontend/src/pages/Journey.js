import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchMilestones, fetchDayoProgress } from '../api/dayoApi';
import './Journey.css';
import { Helmet } from 'react-helmet-async'; // Use async version for better performance

const Journey = ({ onShowModal }) => {
  const [milestones, setMilestones] = useState([]);
  const [currentDay, setCurrentDay] = useState(1);
  const [expandedMilestone, setExpandedMilestone] = useState(null);
  const [isLoading, setIsLoading] = useState(true); // Add loading state for better UX
  const [error, setError] = useState(null); // Add error handling

  useEffect(() => {
    const loadData = async () => {
      try {
        setIsLoading(true);
        const [fetchedMilestones, fetchedDay] = await Promise.all([
          fetchMilestones(),
          fetchDayoProgress()
        ]);
        setMilestones(fetchedMilestones);
        setCurrentDay(fetchedDay);
      } catch (err) {
        console.error('Error loading journey data:', err);
        setError('Failed to load journey data. Please try again later.');
      } finally {
        setIsLoading(false);
      }
    };
    loadData();
  }, []); // Empty dependency array for one-time fetch

  const toggleMilestone = (milestoneDay) => {
    setExpandedMilestone(expandedMilestone === milestoneDay ? null : milestoneDay);
  };

  const progressPercentage = Math.min((currentDay / 100) * 100, 100); // Cap at 100% for safety

  if (isLoading) {
    return (
      <div className="journey-container page-container">
        <div className="loading-spinner">Loading journey...</div> {/* Add a spinner or placeholder */}
      </div>
    );
  }

  if (error) {
    return (
      <div className="journey-container page-container">
        <div className="error-message">{error}</div>
      </div>
    );
  }

  return (
    <div className="journey-container page-container">
      <Helmet>
        <title>Dayo's Journey | Milestones</title>
        <meta name="description" content="Explore each milestone in Dayo’s 100-day Virtual Assistant challenge. From Day 1 to Day 100, track growth and lessons." />
      </Helmet>
      <h2 className="section-headline">My 100-Day Virtual Assistant Challenge</h2>
      <p className="section-subtext">I believe growth comes from consistency. This page is my accountability wall—every milestone marks a key lesson or skill gained.</p>
      <div className="progress-bar-container">
        <div className="progress-bar" style={{ width: `${progressPercentage}%` }}>
          {Math.round(progressPercentage)}% Complete
        </div> {/* Add text inside bar for clarity */}
      </div>
      <div className="timeline" role="list" aria-label="Journey Milestones Timeline"> {/* Add ARIA for accessibility */}
        {milestones.map((milestone) => (
          <div
            key={milestone.day} // Assuming day is unique; add prop-types check if needed
            className={`milestone ${expandedMilestone === milestone.day ? 'expanded' : ''}`}
            onClick={() => toggleMilestone(milestone.day)}
            onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') toggleMilestone(milestone.day); }} // Keyboard accessibility
            tabIndex={0} // Make clickable with keyboard
            role="button"
            aria-expanded={expandedMilestone === milestone.day}
            aria-controls={`milestone-content-${milestone.day}`}
          >
            <h3>{milestone.title}</h3>
            <div
              id={`milestone-content-${milestone.day}`}
              className="milestone-content"
              style={{ transition: 'max-height 0.3s ease, opacity 0.3s ease' }} // Smooth expansion animation
            >
              <p>{milestone.content}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="text-center" style={{ marginTop: '2rem' }}>
        <button className="cta-button cta-button-primary" onClick={onShowModal}>
          Want to start your own 100-day challenge? Click here to begin.
        </button>
      </div>
    </div>
  );
};

export default Journey;