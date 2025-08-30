import React, { useState } from 'react';
import './Modal.css';
import { submitChallenge } from '../api/dayoApi';

const Modal = ({ show, onClose }) => {
    const [goal, setGoal] = useState('');
    const [startDate, setStartDate] = useState('');
    const [email, setEmail] = useState('');
    const [status, setStatus] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('Submitting...');
        try {
            await submitChallenge({ goal, startDate, email });
            setStatus('Success! Your journey has been logged.');
            setTimeout(() => {
                onClose();
                setStatus('');
                setGoal('');
                setStartDate('');
                setEmail('');
            }, 2000);
        } catch (error) {
            setStatus('Failed to submit. Please try again.');
        }
    };

    if (!show) {
        return null;
    }

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                <span className="close-btn" onClick={onClose}>&times;</span>
                <h2>Start Your Own Journey</h2>
                <p>Ready to track your own progress? Enter a goal and start date to begin!</p>
                <form onSubmit={handleSubmit}>
                    <label htmlFor="goal">Your Goal:</label>
                    <input type="text" id="goal" value={goal} onChange={(e) => setGoal(e.target.value)} required placeholder="e.g., Learn to code in 100 days" />
                    <label htmlFor="startDate">Start Date:</label>
                    <input type="date" id="startDate" value={startDate} onChange={(e) => setStartDate(e.target.value)} required />
                    <label htmlFor="email">Your Email:</label>
                    <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="your@email.com" />
                    <button type="submit" className="cta-button cta-button-primary">Start Tracking</button>
                    {status && <p className="status-message">{status}</p>}
                </form>
            </div>
        </div>
    );
};

export default Modal;