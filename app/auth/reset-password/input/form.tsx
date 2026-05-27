"user client";

import React, { useState } from 'react';
import Link from "next/link";

export const Reset = () => {
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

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
                <h2 className="form-title mb-2">Set New Password</h2>
                <p className="form-subtitle">
                    Please enter your new password below. Ensure it is secure and unique to this account.
                </p>
            </div>

            {/* Reset Password Form */}
            <form onSubmit={(e) => e.preventDefault()}>

                {/* New Password Field */}
                <div className="mb-3">
                    <label className="form-label-custom">New Password</label>
                    <div className="position-relative">
                        <input
                            type={showNewPassword ? "text" : "password"}
                            className="form-control form-input-custom pe-5"
                            placeholder="Enter new password"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowNewPassword(!showNewPassword)}
                            className="password-toggle-btn position-absolute top-50 end-0 translate-middle-y border-0 bg-transparent px-3"
                        >
                            <svg width="20" height="20" fill="#8e8e93" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Confirm Password Field */}
                <div className="mb-2">
                    <label className="form-label-custom">Confirm Password</label>
                    <div className="position-relative">
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            className="form-control form-input-custom pe-5"
                            placeholder="Re-enter new password"
                            required
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="password-toggle-btn position-absolute top-50 end-0 translate-middle-y border-0 bg-transparent px-3"
                        >
                            <svg width="20" height="20" fill="#8e8e93" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M12 4.5C7 4.5 2.73 7.61 1 12c1.73 4.39 6 7.5 11 7.5s9.27-3.11 11-7.5c-1.73-4.39-6-7.5-11-7.5zM12 17c-2.76 0-5-2.24-5-5s2.24-5 5-5 5 2.24 5 5-2.24 5-5 5zm0-8c-1.66 0-3 1.34-3 3s1.34 3 3 3 3-1.34 3-3-1.34-3-3-3z" />
                            </svg>
                        </button>
                    </div>
                </div>

                {/* Password strength/requirement criteria text */}
                <p className="password-help-text mb-4">Must be at least 8 characters.</p>

                {/* Action Button */}
                <button type="submit" className="btn btn-primary-custom w-100 mb-4">
                    Update Password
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
}

export default Reset;