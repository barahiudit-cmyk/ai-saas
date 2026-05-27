"use client";
// import React from 'react';
import { Check, Play, Waves } from 'lucide-react';

export const HowItWorks = () => {
    
    return (
        <section className="py-5 how-it-work" style={{ overflow: 'hidden', minHeight: '100vh' }} id="how-it-works">
            <div className="container py-5">

                {/* Header - Using Bootstrap Text Classes */}
               <div className="text-center mb-5" data-aos="fade-up">
                    <span className="badge rounded-pill bg-white text-primary px-3 py-2 mb-3 shadow-sm uppercase">
                        HOW IT WORKS
                    </span>
                    <h2 className="display-4 fw-bold text-white mb-4">
                        Create high-performing AI content in just a few simple steps.
                    </h2>
                    <p className="lead text-white-50 mx-auto" style={{ maxWidth: '700px' }}>
                        Generate high-performing content faster with AI-powered workflows built for creators, marketers, and modern brands.
                    </p>
                </div>

                {/* The Grid - Using Bootstrap Rows & Cols */}
                <div className="row g-4">

                    {/* STEP 1 */}
                    <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="100">
                        <div className="glass-card h-100 p-4 rounded-2 position-relative d-flex flex-column shadow overflow-hidden" >
                            <div className="d-flex justify-content-between">
                                <h3 className="h4 fw-bold text-white w-75">Choose your content format</h3>
                                <span className="text-white-50 fw-bold">1</span>
                            </div>
                            <p className="text-white-50 small mb-5">Select from captions, LinkedIn posts, viral hooks, marketing copy, and creator-focused templates.</p>

                            <div className=" position-relative" style={{ height: 'auto' }}>
                                {/* Floating Component */}
                                <div className="bg-white rounded-3 p-3 shadow-lg float-card-right" >
                                    <div className="d-flex align-items-center gap-2 mb-2 border-bottom pb-2">
                                        <div className="bg-primary-subtle p-1 rounded-circle">
                                            <Check size={12} className="text-primary" />
                                        </div>
                                        <span className="fw-bold text-dark small">SELECT FORMAT</span>
                                    </div>
                                    <div className="bg-light p-2 rounded-3 text-primary fw-bold small d-flex justify-content-between mb-2">
                                        LinkedIn Post <Check size={12} />
                                    </div>
                                    <div className="text-secondary small p-2">Instagram Caption</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* STEP 2 */}
                    <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="200">
                        <div className="glass-card h-100 p-4 rounded-2 position-relative d-flex flex-column shadow">
                            <div className="d-flex justify-content-between">
                                <h3 className="h4 fw-bold text-white w-75">Describe your idea or goal</h3>
                                <span className="text-white-50 fw-bold">2</span>
                            </div>
                            <p className="text-white-50 small mb-5">Enter your topic, audience, or content objective and let AI understand exactly what you need.</p>

                            <div className="mt-auto d-flex justify-content-center" style={{ height: 'auto' }}>
                                <div className="bg-white rounded-3 p-2 shadow-lg float-card-left text-center" style={{ width: '70%' }}>
                                    <h4 className="h5 fw-bold text-dark mb-4">Analyzing...</h4>
                                    <div className="d-flex justify-content-center gap-1 mb-3">
                                        <div className="bg-primary rounded-pill animate-wave" style={{ width: '4px', height: '30px', animationDelay: '0s' }}></div>
                                        <div className="bg-primary rounded-pill animate-wave" style={{ width: '4px', height: '30px', animationDelay: '0.2s' }}></div>
                                        <div className="bg-primary rounded-pill animate-wave" style={{ width: '4px', height: '30px', animationDelay: '0.4s' }}></div>
                                    </div>
                                    <span className="text-muted smallest text-uppercase">Generating content</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* STEP 3 */}
                    <div className="col-lg-4 col-md-6" data-aos="fade-up" data-aos-delay="300">
                        <div className="glass-card h-100 p-4 rounded-2 position-relative d-flex flex-column shadow overflow-hidden">
                            <div className="d-flex justify-content-between">
                                <h3 className="h4 fw-bold text-white w-75">Generate, edit, and publish</h3>
                                <span className="text-white-50 fw-bold">3</span>
                            </div>
                            <p className="text-white-50 small mb-5">Instantly generate optimized content, refine outputs, and publish across your favorite platforms.</p>

                            <div className="mt-auto position-relative" style={{ height: 'auto' }}>
                                <div className="bg-white rounded-3 p-3 shadow-lg float-card-right bottom-15 ms-auto " style={{ width: '70%' }}>
                                    <div className="d-flex justify-content-between align-items-center mb-2">
                                        <div className="d-flex align-items-center gap-2">
                                            <Play size={18} className="text-primary" />
                                            <span className="fw-bold text-dark small">Adam</span>
                                        </div>
                                        <span className="text-muted small mx-1">04:00</span>
                                    </div>
                                    <button className="btn btn-secondary w-100 rounded-2 fs-6"><small>Add to workspace</small></button>
                                </div>
                                <div className="position-absolute bottom-0 start-0 bg-white-10 backdrop-blur border border-white-20 rounded-pill w-100 px-3 py-2 text-white small d-flex align-items-center gap-2">
                                    <Waves size={14} /> Your Brand Voice
                                </div>
                            </div>
                        </div>
                    </div>

                </div>
            </div>

            {/* <style jsx>{`

   
      `}</style> */}
        </section>
    );
};

export default HowItWorks;