'use client';

import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import Link from "next/link";
import Image from "next/image";
import ForgotPasswordForm from './input/form';
import '../../../styles/auth-css/auth.css';// Make sure to import the custom CSS

export default function ForgotPassword() {
  return (
    <div className="forgot-wrapper d-flex align-items-center justify-content-center min-vh-100 bg-black">
      <div className="container-fluid p-0 min-vh-100">
        <div className="row g-0 min-vh-100 panel-wrapper">
       

          {/* LEFT PANEL - Gradient & Steps */}
          <div className="col-lg-6 d-none d-lg-flex flex-column justify-content-between p-5 left-panel position-relative">
            <div className="circle"></div>
            <div className="circle"></div>
            <div className="circle"></div>
            <div className="circle"></div>
            <div className="circle"></div>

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

            {/* Middle text & steps */}
            <div className="middle-section d-flex flex-column align-items-center justify-content-center flex-grow-1 z-3">
              <h1 className="hero-title text-center mb-2">Reset Password</h1>
              <p className="hero-subtitle text-center mb-5">
                Follow these simple steps to recover<br />your account access safely.
              </p>

              {/* Step checklist (Maintained for layout continuity) */}
              <div className="steps-container w-100 d-flex flex-column gap-3" style={{ maxWidth: '380px' }}>
                {/* Step 1: Active */}
                <div className="step-card step-active d-flex align-items-center gap-3">
                  <div className="step-number-badge active-badge">1</div>
                  <span className="step-label">Request reset link</span>
                </div>

                {/* Step 2 */}
                <div className="step-card d-flex align-items-center gap-3">
                  <div className="step-number-badge">2</div>
                  <span className="step-label">Check your inbox</span>
                </div>

                {/* Step 3 */}
                <div className="step-card d-flex align-items-center gap-3">
                  <div className="step-number-badge">3</div>
                  <span className="step-label">Set up a new password</span>
                </div>
              </div>
            </div>

            {/* Bottom spacer to align text center vertically */}
            <div className="pb-3 z-3"></div>
          </div>

             {/* RIGHT PANEL - Form */}
          <div className="col-lg-6 d-flex align-items-center justify-content-center p-4 p-md-5 bg-black">
            {/* RIGHT PANEL - Form */}

            <ForgotPasswordForm />
          </div>
        </div>
      </div>
    </div>
  );
}