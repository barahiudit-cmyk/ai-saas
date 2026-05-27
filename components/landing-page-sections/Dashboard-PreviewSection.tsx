"use client";

import React from 'react';
import {
    ArrowRight,

    Sparkles
} from 'lucide-react';
import Image from 'next/image';
export const DashboardPreview = () => {
    return (
        <section className="relative w-full pb-4 md:py-32 px-6 dashboard-preview-section bg-black overflow-hidden" id="template">
            {/* Background Decorative Glow */}
            <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="container mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">

                    {/* LEFT CONTENT: 5-Column Width */}
                    <div className="lg:col-span-5 z-10">
                        {/* Top Heading */}
                        <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight mb-8 leading-[1.1]" data-aos="fade-down" data-aos-delay="100">
                            AI-Powered Dashboard, <br />
                            Everything You Need to Scale Content Creation
                        </h2>

                        {/* Description */}
                        <p className="text-slate-400 text-lg leading-relaxed mb-10 max-w-md font-normal" data-aos="fade-down" data-aos-delay="200">
                            Generate high-performing captions, viral hooks, LinkedIn posts, and marketing content with AI-powered workflows built for creators and growing brands.
                        </p>

                        {/* CTA Button */}
                        <button  className="flex items-center rounded-3 p-2 gap-2 mb-4 bg-[#4F46E5] hover:bg-[#4338CA] text-white font-bold rounded-full transition-all group mb-20 shadow-lg shadow-indigo-500/20 small" data-aos="fade-down" data-aos-delay="300">
                            Start Creating
                            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                        </button>

                        {/* Feature Icon Grid (Exact layout as the image) */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-12 lg:gap-16">
                            {/* Feature 1 */}
                            <div className="space-y-4" data-aos="fade-right" data-aos-delay="400">

                                <h4 className="text-white font-bold text-xl tracking-tight">Content Creation Workspace</h4>
                                <p className="text-slate-500 text-sm leading-relaxed" data-aos="fade-right" data-aos-delay="500">
                                    ✔ AI-powered content generation
                                    ✔ Smart workflow optimization
                                </p>
                            </div>

                            {/* Feature 2 */}
                            <div className="space-y-4" data-aos="fade-right" data-aos-delay="600">

                                <h4 className="text-white font-bold text-xl tracking-tight">Performance & Insights</h4>
                                <p className="text-slate-500 text-sm leading-relaxed" data-aos="fade-right" data-aos-delay="700">
                                    ✔ Multi-platform content support
                                    ✔ Real-time analytics & insights
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* RIGHT SIDE: Dashboard Image Container (7-Column Width) */}
                    <div className="lg:col-span-7 relative group" data-aos="fade-left" data-aos-delay="500">
                        {/* Subtle glow behind image */}
                        <div className="absolute -inset-4 bg-indigo-500/20 rounded-[2rem] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                        <div className="relative  overflow-hidden bg-[#0A0A0A] shadow-2xl shadow-black">
                            {/* Replace '/dashboard.png' with your actual image path */}
                            <Image 
                                src="/assets/imgs/dashboard-preview.png"
                                alt="AI Content Dashboard"
                                className="w-full h-auto object-cover block opacity-95 group-hover:opacity-100 transition-all duration-500 group-hover:scale-[1.02]"
                                width={800}
                                height={600}
                            />

                            {/* Premium Glass Shine Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-tr from-white/5 via-transparent to-transparent pointer-events-none" />
                        </div>

                        {/* Floating Detail Badge (Optional Decoration) */}
                        <div className="absolute -bottom-6 left-12 bg-indigo-600 p-4 rounded-2xl shadow-2xl hidden xl:block animate-float">
                            <Sparkles className="text-white" size={24} />
                        </div>
                    </div>

                </div>
            </div>

        
        </section>
    );
};

export default DashboardPreview;