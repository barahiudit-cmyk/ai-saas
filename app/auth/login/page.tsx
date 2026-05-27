'use client';
import 'bootstrap/dist/css/bootstrap.min.css';
import Image from "next/image";
import Link from "next/link";

import LoginForm from './input/form';
import '../../../styles/auth-css/auth.css';

export default function Login() {

  return (
    <div className="login-wrapper d-flex align-items-center justify-content-center min-vh-100 bg-black">
      <div className="container-fluid p-0 min-vh-100">
        <div className="row g-0 min-vh-100 panel-wrapper">
          {/* LEFT PANEL - Gradient & Steps */}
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


            {/* Middle text & steps */}
            <div className="middle-section d-flex flex-column align-items-center justify-content-center flex-grow-1 z-3">
              <h1 className="hero-title text-center mb-2">Welcome Back</h1>
              <p className="hero-subtitle text-center mb-5">
                Log in to your account to manage<br />your active workspaces.
              </p>

              {/* Step checklist (Maintained for exact design balance) */}
              <div className="steps-container w-100 d-flex flex-column gap-3" style={{ maxWidth: '380px' }}>
                {/* Step 1: Active */}
                <div className="step-card step-active d-flex align-items-center gap-3">
                  <div className="step-number-badge active-badge">1</div>
                  <span className="step-label">Secure your credentials</span>
                </div>

                {/* Step 2 */}
                <div className="step-card d-flex align-items-center gap-3">
                  <div className="step-number-badge">2</div>
                  <span className="step-label">Access your workspace</span>
                </div>

                {/* Step 3 */}
                <div className="step-card d-flex align-items-center gap-3">
                  <div className="step-number-badge">3</div>
                  <span className="step-label">Connect your pipeline</span>
                </div>
              </div>
            </div>

            {/* Bottom spacer to align text center vertically */}
            <div className="pb-3 z-3"></div>
          </div>

          {/* RIGHT PANEL - Form */}
          <div className="col-lg-6 d-flex align-items-center justify-content-center p-4 p-md-5 bg-black">
            <LoginForm />
          </div>


        </div>
      </div>
    </div>
  );
}