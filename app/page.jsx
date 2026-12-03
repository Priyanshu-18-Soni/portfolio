"use client";

import { useState } from "react";
import Image from "next/image";
import { personal } from "@/src/data/portfolio";

const screenshots = [
  ["Dashboard", "/societypro-dashboard.png"],
  ["Resident management", "/societypro-residents.png"],
  ["Maintenance payments", "/societypro-payments.png"],
  ["Committee permissions", "/societypro-committee.png"],
];

function AdmissionPreview() {
  const [features, setFeatures] = useState([310, 105, 3, 3.5, 3.5, 8.5, 0]);
  const fields = [["GRE score", 0, 340, 1], ["TOEFL score", 0, 120, 1], ["University rating", 1, 5, 1], ["SOP strength", 1, 5, 0.5], ["LOR strength", 1, 5, 0.5], ["CGPA", 0, 10, 0.01], ["Research experience", 0, 1, 1]];
  const coefficients = [0.00243444, 0.00299587, 0.0025688, 0.00181369, 0.01723798, 0.11252708, 0.02402679];
  const prediction = -1.4214470719 + features.reduce((sum, value, index) => sum + value * coefficients[index], 0);
  const chance = Math.max(0, Math.min(100, prediction * 100));

  return (
    <aside className="model-panel" aria-label="Interactive admission estimate preview">
      <div className="model-heading"><span className="model-mark">01</span><div><p className="eyebrow">A small working demo</p><h2>Admission estimate</h2></div></div>
      <p className="model-copy">Adjust the same seven inputs as the trained model and see its estimate change. This is not an admissions guarantee.</p>
      {fields.map(([label, min, max, step], index) => <label className="range-label" key={label}><span>{label}</span><output>{index === 5 ? features[index].toFixed(2) : index === 3 || index === 4 ? features[index].toFixed(1) : index === 6 ? (features[index] ? "Yes" : "No") : features[index]}</output><input aria-label={label} type="range" min={min} max={max} step={step} value={features[index]} onChange={(e) => setFeatures((values) => values.map((value, i) => i === index ? Number(e.target.value) : value))} /></label>)}
      <div className="estimate"><span>Model estimate</span><strong>{chance.toFixed(1)}<small>%</small></strong></div>
      <p className="model-footnote">Linear Regression loaded from the supplied model.pkl. Estimate is bounded to 0–100% for display.</p>
      <a className="text-link" href="https://admission-predictor-fzdhmrw9g5spzeluyayyxo.streamlit.app/" target="_blank" rel="noreferrer">Open the full predictor ↗</a>
    </aside>
  );
}

function SocietyProCaseStudy() {
  return <section className="section work-section" id="work">
    <div className="section-intro"><p className="eyebrow">Selected work · 01</p><h2>SocietyPro</h2><p className="lead">A housing-society platform built around the details that make shared administration hard: permissions, tenant boundaries and payment state.</p></div>
    <div className="project-meta"><div><span>My role</span><strong>Backend lead · team of 2</strong></div><div><span>Built with</span><strong>Node, Express, MongoDB, JWT, Razorpay (test mode)</strong></div><div><span>Scope</span><strong>~41 API routes · 6 collections</strong></div></div>
    <div className="screens-grid">{screenshots.map(([label, src]) => <figure className="screen" key={src}><Image src={src} alt={`SocietyPro ${label} screen`} width={1920} height={1080} sizes="(max-width: 760px) 100vw, 50vw" /><figcaption>{label}</figcaption></figure>)}</div>
    <div className="case-copy"><div><p className="eyebrow">What I owned</p><p>Architecture, schemas, API design, security and payment integration. I built owner and resident auth, JWT role checks, tenant-scoped queries, resident approvals, committee permissions, billing, complaints, notices and the treasury ledger. I coordinated API contracts and testing with the frontend teammate.</p></div><div><p className="eyebrow">A hard edge case</p><p>Payment verification can arrive through both the browser and Razorpay webhook. I guarded bill capture atomically, added a unique ledger reference, and used timing-safe signature checks so a replay could not credit the ledger twice. Four integration test suites cover backend flows.</p></div></div>
    <div className="project-links"><a className="button button-dark" href="https://society-pro-mern.vercel.app/" target="_blank" rel="noreferrer">Visit live app ↗</a><a className="text-link" href="https://github.com/Priyanshu-18-Soni/SocietyPro_MERN" target="_blank" rel="noreferrer">Source on GitHub ↗</a></div>
  </section>;
}

export default function Home() {
  return <>
    <header className="topbar"><a className="wordmark" href="#top">Priyanshu Soni<span> / portfolio</span></a><nav><a href="#work">Work</a><a href="#about">Background</a><a href="#contact">Contact</a></nav><a className="resume-link" href="/resume.pdf" target="_blank">Resume ↗</a></header>
    <main id="top">
      <section className="hero"><div className="hero-copy"><p className="eyebrow">Mumbai, India · BSc Information Technology</p><h1>I build software for the systems people rely on.</h1><p className="hero-lead">I’m Priyanshu, a student developer focused on backend engineering and practical machine-learning projects. Recently, I led the backend for a housing-society platform.</p><div className="hero-actions"><a className="button button-dark" href="#work">Explore SocietyPro ↓</a><a className="text-link" href={`mailto:${personal.email}`}>Get in touch ↗</a></div><div className="hero-note"><span className="note-rule"/>Currently studying at Thakur Shyam Narayan Degree College, graduating 2027.</div></div><AdmissionPreview /></section>
      <div className="ticker"><span>Building thoughtful products</span><span>Backend systems</span><span>Machine learning</span><span>Mumbai, India</span></div>
      <SocietyProCaseStudy />
      <section className="section predictor-section"><div><p className="eyebrow">Selected work · 02</p><h2>Master’s Admission Predictor</h2><p className="lead">A Streamlit app that estimates admission chances from GRE, TOEFL, university rating, SOP, LOR, CGPA and research experience.</p><p className="body-copy">I trained a scikit-learn Linear Regression model on the Graduate Admission 2 dataset, using an 80/20 train/test split. The live app runs the complete seven-input model; the hero demo is a simplified interactive illustration.</p><a className="text-link" href="https://github.com/Priyanshu-18-Soni/admission-predictor" target="_blank" rel="noreferrer">Source on GitHub ↗</a><span className="spacer"/><a className="text-link" href="https://admission-predictor-fzdhmrw9g5spzeluyayyxo.streamlit.app/" target="_blank" rel="noreferrer">Try the app ↗</a></div><div className="data-note"><span className="data-number">500</span><span>applicant records in the supplied dataset</span><small>Graduate Admission 2 · Kaggle</small></div></section>
      <section className="section background-section" id="about"><div><p className="eyebrow">A little context</p><h2>Learning by building.</h2></div><div className="background-content"><p className="lead">I’m pursuing a BSc in Information Technology at Thakur Shyam Narayan Degree College (2024–2027). I like work where data, product decisions and dependable backend behavior meet.</p><div className="timeline"><article><span>2026 — now</span><div><h3>Head, CSI Committee PR Team</h3><p>Leading a five-member team supporting outreach for Envision and HackVision at TSDC.</p></div></article><article><span>Nov — Dec 2025</span><div><h3>AI/ML course · Naviotech</h3><p>Coursework in artificial intelligence and machine learning.</p></div></article><article><span>Jan — Mar 2025</span><div><h3>AI Web Development · Edupro</h3><p>Coursework in AI-powered web development.</p></div></article></div><p className="stack-line"><span>Tools I use</span> React · Node.js · Express · MongoDB · Python · scikit-learn · Streamlit · Flutter</p></div></section>
      <section className="contact-band" id="contact"><div><p className="eyebrow">Have a role or a good problem?</p><h2>Let’s talk.</h2></div><div className="contact-links"><a href={`mailto:${personal.email}`}>{personal.email} ↗</a><a href={personal.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a><a href={personal.github} target="_blank" rel="noreferrer">GitHub ↗</a></div></section>
    </main><footer className="footer"><span>Priyanshu Soni</span><span>Designed and built with care · 2026</span></footer>
  </>;
}
