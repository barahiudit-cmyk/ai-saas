"user client";

import React, { useRef, useState } from 'react';



export const EmailOpt = () => {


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
                className="btn btn-primary w-100 mb-3"
                style={{
                    height: '52px',
                    borderRadius: '14px'
                }}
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
                    className="btn btn-link text-decoration-none ms-1 p-0"
                >
                    Resend Email
                </button>

            </div>

        </form>
    );
}


export default EmailOpt();