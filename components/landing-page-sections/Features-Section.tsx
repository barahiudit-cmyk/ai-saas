// src/components/sections/Features.tsx
import React from 'react';

const features = [
  {
    id: '01',
    tag: 'Captions',
    title: 'Viral',
    subtitle: 'Hooks',
    desc: 'Generate scroll-stopping hooks designed to increase engagement across modern social platforms.',
    img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=400'
  },

  {
    id: '02',
    tag: 'LinkedIn',
    title: 'Authority',
    subtitle: 'Content',
    desc: 'Create professional LinkedIn posts that build credibility, trust, and audience authority.',
    img: 'https://images.unsplash.com/photo-1557426272-fc759fdf7a8d?w=400'
  },

  {
    id: '03',
    tag: 'Marketing',
    title: 'High-Converting',
    subtitle: 'Copy',
    desc: 'Write persuasive marketing copy optimized for clicks, conversions, and audience growth.',
    img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400'
  },

  {
    id: '04',
    tag: 'Creators',
    title: 'Brand',
    subtitle: 'Voice',
    desc: 'Train AI to match your tone, writing style, and brand personality across every platform.',
    img: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400'
  },
];

export const Features = () => {
  return (
    <section className="features-section " id="features">
      <div className="container p-0">
        <div className="row g-2">
          {features.map((f) => (
            <div key={f.id} className="col-md-6 col-lg-3">
              <div className="feature-card h-100 p-3 d-flex flex-column" data-aos="fade-up" data-aos-delay={parseInt(f.id) * 100}>
                <div className="d-flex justify-content-between align-items-center mb-5">
                  <div className="d-flex align-items-baseline gap-1">
                    <span className="fw-bold fs-4">{f.id}</span>
                    <span className="text-uppercase fw-bold text-muted small" style={{ fontSize: '10px' }}>Feature</span>
                  </div>
                  <span className="badge rounded-pill border text-muted fw-bold px-3 py-2 uppercase" style={{ fontSize: '10px' }}>
                    {f.tag}
                  </span>
                </div>

                <div className="image-wrapper mx-auto mb-5">
                  <img src={f.img} alt={f.title} className="object-cover shadow-sm" />
                </div>

                <div className="mt-auto">
                  <h3 className="fw-bold h4 mb-3">
                    {f.title} <span className="text-muted fw-normal">{f.subtitle}</span>
                  </h3>
                  <p className="text-muted small leading-relaxed">
                    {f.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* <style jsx>{`
       
      `}</style> */}
    </section>
  );
};