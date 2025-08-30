import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Modal from './components/Modal';
import Home from './pages/Home';
import Journey from './pages/Journey';
import Services from './pages/Services';
import About from './pages/About';
import { fetchDayoProgress } from './api/dayoApi';
import './App.css';

const App = () => {
    const [showModal, setShowModal] = useState(false);
    const [currentDay, setCurrentDay] = useState(1);

    useEffect(() => {
        const getDayoProgress = async () => {
            const day = await fetchDayoProgress();
            setCurrentDay(day);
        };
        getDayoProgress();
    }, []);

    const handleShowModal = () => setShowModal(true);
    const handleCloseModal = () => setShowModal(false);

    return (
        <Router>
            <div className="app-container">
                <Header currentDay={currentDay} />
                <main className="main-content">
                    <Routes>
                        <Route path="/" element={<Home onShowModal={handleShowModal} />} />
                        <Route path="/journey" element={<Journey onShowModal={handleShowModal} />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/about" element={<About />} />
                    </Routes>
                </main>
                <Footer />
                <Modal show={showModal} onClose={handleCloseModal} />
            </div>
        </Router>
    );
};

export default App;