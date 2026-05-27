// src/components/sections/Hero.tsx
"use client";

// import React, { useEffect, useState } from 'react';
import { TypeAnimation } from 'react-type-animation';
import { Features } from '@/components/layout/Features-Section';
import { ChevronRight, Sparkles } from 'lucide-react';



export const Hero = () => {



  return (

    <section className="hero-wrapper d-flex align-items-center justify-content-center overflow-hidden">
      {/* Aurora Background Beams */}
      <div className="aurora-container">
        <div className="beam beam-1"></div>
        <div className="beam beam-2"></div>
        <div className="beam beam-3"></div>

        <div className="glow-center"></div>
      </div>

      <div className="container position-relative z-3">
        <div className="row justify-content-center mb-4">
          <div className="col-lg-10 col-xl-8 text-center">

            {/* Top Indicator Section */}
            <div className="indicator-group mb-5 d-flex flex-column align-items-center">
              <div className="wave-icon mb-2">
                <svg width="40" height="12" viewBox="0 0 40 12" fill="none">
                  <path d="M0 10 Q 10 0, 20 10 T 40 10" stroke="rgba(255,255,255,0.3)" strokeWidth="2" fill="none" />
                </svg>
              </div>
              <p className="indicator-text text-uppercase tracking-widest">
                Over 85% of content <br /> is never optimized for growth
              </p>
            </div>

            {/* Main Headline */}
            <h1 className="hero-title display-1 fw-semibold text-white mb-4" data-aos="fade-down">
              Create Content That <br />
              <TypeAnimation
                sequence={[
                  'Actually Performs',
                  2000,
                  'Builds Audience',
                  2000,
                  'Drives Engagement',
                  2000,
                  'Goes Viral',
                  2000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="gradient-text"
              />
            </h1>
            {/* Subtext */}
            <p className="hero-subtitle lead text-secondary mx-auto mb-5" data-aos="fade-up" data-aos-delay="200">
              Generate viral hooks, LinkedIn posts, captions, and marketing content powered by AI trained for modern creators and growing brands.
            </p>

            {/* Premium Split Button */}
            <div className="d-flex justify-content-center" data-aos="fade-up" data-aos-delay="400">
              <a href="#" className="premium-split-btn d-flex align-items-stretch">
                <span className="btn-label px-4 py-3">Start Creating</span>
                <span className="btn-arrow d-flex align-items-center px-3">
                  <ChevronRight size={18} />
                </span>
              </a>
            </div>

          </div>
        </div>


        <Features />

      </div>


    </section>





  );
};