"user client ";

import Link from "next/link";
import Image from "next/image";
// import React, { useState } from 'react';


// Make sure to import the custom CSS

export const ForgotPasswordForm = () => {
    // const [email, setEmail] = useState('');

    return (
        <div className="form-container w-100" style={{ maxWidth: '440px' }}>

            {/* Back to Login link positioned high */}
            <div className="mb-5">
                
                <Link href="/auth/login" className="back-link d-inline-flex align-items-center gap-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                    Back to Log in
                </Link>
            </div>
          

            <div className="text-start mb-4">
                <h2 className="form-title mb-2">Forgot Password?</h2>
                <p className="form-subtitle">
                    Enter the email address associated with your account, and we ll send you a link to reset your password.
                </p>
            </div>

            {/* Recovery Form */}
            <form onSubmit={(e) => e.preventDefault()}>

                {/* Email Field */}
                <div className="mb-4">
                    <label className="form-label-custom">Email Address</label>
                    <input
                        type="email"
                        className="form-control form-input-custom"
                        placeholder="eg. johnfrans@gmail.com"
                        required
                    />
                </div>

                {/* Action Button */}
                <button type="submit" className="btn btn-primary-custom w-100 mb-4">
                    Send Recovery Link
                </button>

                {/* Help support line */}
                <div className="text-center mt-2">
                    <span className="footer-switch-text">
                        Still need help? <a href="#" className="signup-link">Contact support</a>
                    </span>
                </div>
            

            </form>

        </div>
    );
};


export default ForgotPasswordForm;