'use client';

import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Link from 'next/link';
import Image from 'next/image';
import '../../../styles/auth-css/auth.css'; 

export default function NotFound() {
  return (
    <div className="error-wrapper d-flex align-items-center justify-content-center min-vh-100 bg-black">
      <div className="container-fluid p-0 min-vh-100">
        <div className="row g-0 min-vh-100 panel-wrapper">
          
          {/* LEFT PANEL - Gradient & Branding */}
          <div className="col-lg-6 d-none d-lg-flex flex-column justify-content-between p-5 left-panel position-relative">
              {/* this is for the bg circle  */}
            <div className="circle"></div>
            <div className="circle"></div>
            <div className="circle"></div>
            <div className="circle"></div>
            <div className="circle"></div>

            {/* <div className="vignette-overlay"></div> */}

            {/* Logo */}
            <div className="logo-section d-flex align-items-center gap-2 z-3 pt-3">
              <Link href="/" className="navbar-brand d-flex align-items-center gap-2 m-0">
                <div className="logo-box">
                  <Image src="/assets/imgs/virexa-ai2.png"
                    alt="Virexa AI Logo"
                    width={50}
                    height={50}

                    className="logo-image"
                  />
                </div>
                <span className="logo-text">Virexa<span className="text-secondary-custom">AI</span></span>
              </Link>

            </div>

            {/* Middle Section (Decorative) */}
            <div className="middle-section d-flex flex-column align-items-center justify-content-center flex-grow-1 z-3">
              <div className="status-icon mb-4">
                 <svg width="80" height="80" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10"></circle>
                    <line x1="12" y1="8" x2="12" y2="12"></line>
                    <line x1="12" y1="16" x2="12.01" y2="16"></line>
                 </svg>
              </div>
              <h1 className="hero-title text-center mb-2">System Error</h1>
              <p className="hero-subtitle text-center">
                We are experiencing a temporary issue<br />or the page is not found.
              </p>
            </div>

            <div className="pb-3 z-3"></div>
          </div>

          {/* RIGHT PANEL - Error Content */}
          <div className="col-lg-6 d-flex align-items-center justify-content-center p-4 p-md-5 bg-black">
            <div className="text-center" style={{ maxWidth: '440px' }}>
              
              {/* Error Big Text */}
              <h1 className="error-code mb-2">404</h1>
              
              <h2 className="form-title mb-2">Page Not Found</h2>
              <p className="form-subtitle mb-5">
                The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
              </p>

              {/* Action Buttons */}
              <div className="d-grid gap-3">
                <Link href="/auth/login" className="btn btn-primary-custom py-3">
                  Return to Login
                </Link>
                <a href="#" className="btn btn-outline-custom py-3">
                  Contact Support
                </a>
              </div>

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}