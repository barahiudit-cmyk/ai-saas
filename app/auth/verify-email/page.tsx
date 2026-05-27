'use client';
import React, { useRef, useState } from 'react';

import 'bootstrap/dist/css/bootstrap.min.css';

import Link from 'next/link';
import '../../../styles/auth-css/auth.css';

export default function VerifyEmail() {

    // OTP State
    const [otp, setOtp] = useState<string[]>(new Array(6).fill(""));

    // Input Refs
    const inputRefs = useRef<(HTMLInputElement | null)[]>([]);


     // Handle Input Change
    const handleChange = (value: string, index: number) => {

        // Allow only numbers
        if (!/^\d?$/.test(value)) return;

        const newOtp = [...otp];
        newOtp[index] = value;

        setOtp(newOtp);

        // Move to next input
        if (value && index < otp.length - 1) {
            inputRefs.current[index + 1]?.focus();
        }
    };

    // Handle Backspace
    const handleKeyDown = (
        e: React.KeyboardEvent<HTMLInputElement>,
        index: number
    ) => {

        if (e.key === 'Backspace') {

            // Move back if current empty
            if (!otp[index] && index > 0) {
                inputRefs.current[index - 1]?.focus();
            }

            // Clear current input
            const newOtp = [...otp];
            newOtp[index] = '';

            setOtp(newOtp);
        }
    };

    // Handle Paste
    const handlePaste = (
        e: React.ClipboardEvent<HTMLDivElement>
    ) => {

        e.preventDefault();

        const pastedData = e.clipboardData
            .getData('text')
            .trim()
            .slice(0, 6);

        // Only numbers
        if (!/^\d+$/.test(pastedData)) return;

        const otpArray = pastedData.split('');

        const newOtp = [...otp];

        otpArray.forEach((num, idx) => {
            if (idx < 6) {
                newOtp[idx] = num;
            }
        });

        setOtp(newOtp);

        // Focus last filled input
        const lastIndex = otpArray.length - 1;

        inputRefs.current[lastIndex]?.focus();
    };

    // Submit
    const handleSubmit = (
        e: React.FormEvent<HTMLFormElement>
    ) => {

        e.preventDefault();

        const finalOtp = otp.join('');

        console.log('OTP:', finalOtp);

        // API call here
    };

    return (

        <div className="min-vh-100 d-flex align-items-center justify-content-center bg-black">

           <div
                className="w-100 p-4"
                style={{ maxWidth: '420px' }} >

                {/* Back Link */}
                <div className="mb-4">

                    <Link href="/auth/login" className="text-decoration-none text-light d-inline-flex align-items-center gap-2">

                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none">
                            <path
                                d="M15 18L9 12L15 6"
                                stroke="currentColor"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"/>
                        </svg>
                        Back to Login
                    </Link>

                </div>

                {/* Heading */}
                <div className="mb-4">

                    <h2 className="text-white fw-bold mb-2">
                        Verify Your Email
                    </h2>

                    <p className="text-secondary">
                        We&apos;ve sent a 6-digit verification code to your email.
                    </p>

                </div>

                {/* Form */}
             <form onSubmit={handleSubmit}>

            {/* OTP Inputs */}
            <div className="d-flex gap-2 mb-4" onPaste={handlePaste}>

                {otp.map((digit, index) => (

                    <input
                        key={index}
                        type="text"
                        maxLength={1}
                        value={digit}

                        onChange={(e) =>
                            handleChange(e.target.value, index)
                        }

                        onKeyDown={(e) =>
                            handleKeyDown(e, index)
                        }

                        ref={(el) => {
                            inputRefs.current[index] = el;
                        }}

                        inputMode="numeric"
                        autoComplete="one-time-code"

                        className="form-control text-center text-white bg-dark border-secondary"

                        style={{
                            width: '55px',
                            height: '58px',
                            fontSize: '22px',
                            fontWeight: 600,
                            borderRadius: '14px'
                        }}
                    />

                ))}

            </div>

            {/* Submit Button */}
            <button
                type="submit"
                className="btn btn-primary-custom w-100 mb-4"
               
            >
                Confirm Code
            </button>

            {/* Resend */}
            <div className="text-center">

                <span className="text-secondary">

                    Didn&apos;t receive the email?

                </span>

                <button
                    type="button"
                    className="signup-link small"
                >
                    Resend Email
                </button>

            </div>

        </form>
            </div>


        </div>
    );
}