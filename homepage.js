import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [contributorCount, setContributorCount] = useState(12457);

  useEffect(() => {
    // Simulate counter animation
    const timer = setInterval(() => {
      setContributorCount(prev => prev + Math.floor(Math.random() * 3));
    }, 2000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="quilt-bg">
      {/* Hero Section */}
      <section className="hero-section quilt-pattern">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <h1 className="display-4 fw-bold mb-4">
                We Are Stitching a Secret Quilt of Courage
              </h1>
              <p className="lead mb-5">
                Add Your Patch to the Digital Quilt. Join thousands in solidarity. 
                The masterpiece will be revealed on November 25, 2025.
              </p>
              <div className="d-flex gap-3 justify-content-center flex-wrap">
                <Link to="/add-patch" className="btn btn-primary btn-lg">
                  Add Your Secret Patch
                </Link>
                <button className="btn btn-secondary btn-lg">
                  Learn About the 16 Days of Activism
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Body Section */}
      <section className="py-5">
        <div className="container">
          <div className="row justify-content-center">
            <div className="col-lg-8">
              <div className="text-center mb-5">
                <h2 className="h3 mb-4">About The Movement</h2>
                
                <p className="mb-4">
                  The Quilt of Courage is a global digital initiative by Eagles Empowered to Soar 
                  that brings together voices from around the world in the fight against gender-based violence. 
                  Each patch represents a story, a pledge, or a tribute - a secret commitment to creating 
                  a safer world for all.
                </p>
                
                <p className="mb-4">
                  This collective artwork will remain hidden until November 25, 2025, when we unveil 
                  the complete quilt during the 16 Days of Activism against Gender-Based Violence. 
                  Together, we're weaving a tapestry of hope, resilience, and solidarity.
                </p>

                {/* Counter Element */}
                <div className="counter-section mt-5 p-4 bg-white rounded shadow-sm">
                  <h3 className="h5 mb-3">Patches Added So Far</h3>
                  <div className="counter">{contributorCount.toLocaleString()}</div>
                  <p className="text-muted">people have joined the movement</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white py-4 mt-5">
        <div className="container">
          <div className="row">
            <div className="col-12 text-center">
              <div className="d-flex justify-content-center gap-4 flex-wrap">
                <a href="#about" className="text-white text-decoration-none">About</a>
                <a href="#contact" className="text-white text-decoration-none">Contact</a>
                <a href="#privacy" className="text-white text-decoration-none">Privacy Policy</a>
                <a href="#terms" className="text-white text-decoration-none">Terms of Use</a>
              </div>
              <p className="mt-3 mb-0">
                &copy; 2025 Eagles Empowered to Soar. All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;