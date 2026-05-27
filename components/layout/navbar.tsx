// src/components/layout/Navbar.tsx
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, ChevronRight, Zap } from "lucide-react";
import Image from "next/image";

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Features", href: "#features" },
    { name: "How It Works", href: "#how-it-works" },
    { name: "Pricing", href: "#pricing" },
    { name: "Templates", href: "#template" },
  ];

  return (
    <>
      <nav
        className={`navbar fixed-top transition-all duration-500 ${scrolled ? "py-2" : "py-4"
          }`}
      >
        <div className="container">
          <div className="navbar-custom-container d-flex align-items-stretch justify-content-between w-100">

            {/* LEFT: Logo Section */}
            <div className="d-flex align-items-center px-3 last:border-0   border-white-10">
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

            {/* CENTER: Desktop Links (Segmented) */}
            <div className="d-none d-lg-flex flex-grow-1 align-items-stretch">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  className="nav-segment-link d-flex align-items-center px-4  border-white-10 last:border-0  text-decoration-none text-white-80"
                >
                  {link.name}
                </Link>
              ))}
            </div>

            {/* RIGHT: Actions */}
            <div className="d-flex align-items-center">
              <Link href="/auth/login" className="d-none d-md-block login-link px-4">
                Login
              </Link>
            
              <div className="px-2">
                <Link href="/auth/signup" className="btn-premium d-flex align-items-stretch overflow-hidden">
                  <span className="btn-text">Start Creating</span>
                  <span className="btn-icon">
                    <ChevronRight size={14} />
                  </span>
                </Link>
              </div>

              {/* Mobile Toggle */}
              <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                style={{
                  zIndex: 999999,
                  position: "relative",
                  pointerEvents: "auto",
                  touchAction: "manipulation",
                }}
                className="d-lg-none mobile-toggle border-start border-white-10 px-3"
              >
                {isOpen ? <X color="white" /> : <Menu color="white" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Dropdown */}
        <div className={`mobile-menu-dropdown d-lg-none ${isOpen ? "show" : ""}`}>
          <div className="p-4 d-flex flex-column gap-3">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href} className="mobile-link" onClick={() => setIsOpen(false)}>
                {link.name}
              </Link>
            ))}
            <hr className="border-white-10" />
            <Link href="/signup" className="btn btn-light w-100 fw-bold py-2 rounded-3">Get Started</Link>
          </div>
        </div>
      </nav>


    </>
  );
};