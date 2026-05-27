"use client";

import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

export const AosProvider = () => {

useEffect(() => {

  AOS.init({
    duration: 800,
    once: true,
  });

  setTimeout(() => {
    AOS.refresh();
  }, 500);

}, []);

  return null;
}