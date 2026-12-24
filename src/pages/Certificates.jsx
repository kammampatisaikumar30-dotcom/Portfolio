import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import "../CSS/Certificates.css";

// ✅ Certificates data (added URLs for View button)
const CERTS = {
  UIUX: [
    {
      title: "Google Coursera",
      org: "Build Wireframes and Low-Fidelity Prototypes",
      date: "2026",
      img: "/certs/Coursera.png",
      link: "/certs/Coursera.png",
    },
    {
      title: "Google Coursera",
      org: "Conduct UX Research and Test Early Concepts",
      date: "2026",
      img: "/certs/Coursera1.png",
      link: "/certs/Coursera1.png",
    },
    {
      title: "Google Coursera",
      org: "Start the UX Design Process: Empathize,Define,and Ideate",
      date: "2026",
      img: "/certs/Coursera2.png",
      link: "/certs/Coursera2.png",
    },
    {
      title: "Google Coursera",
      org: "Build Dynamic User Interfaces (UI) for Website",
      date: "2026",
      img: "/certs/Coursera4.png",
      link: "/certs/Coursera4.png",
    },
    {
      title: "Google Coursera",
      org: "Design a User Experience for Social Good &Prepare for Jobs",
      date: "2026",
      img: "/certs/Coursera5.png",
      link: "/certs/Coursera5.png",
    },
    {
      title: "Google Coursera",
      org: "Accelerate Your Job Search with AI",
      date: "2026",
      img: "/certs/Coursera6.png",
      link: "/certs/Coursera6.png",
    },
    {
      title: "Google Coursera",
      org: "Create High-Fidelity Designs and Prototypes inFigma",
      date: "2026",
      img: "/certs/Coursera7.png",
      link: "/certs/Coursera7.png",
    },
  ],
  achievements: [
    {
      title: "Hackwave ",
      org: "SNIST Hackwave 2025",
      date: "2025",
      img: "/certs/Hackwave.png",
      link: "/certs/Hackwave.png",
    },
    {
      title: "TATA",
      org: "TATA Crucible Campus quiz 2025",
      date: "2025",
      img: "/certs/Tata.png",
      link: "/certs/Tata.png",
    },
     {
      title: "EY",
      org: "EY Techathon 6.0",
      date: "2025",
      img: "/certs/EY.png",
      link: "/certs/EY.png",
    },
  ],
  other: [
    {
      title: "CISCO Network Academy",
      org: "JavaScript Essentials 1",
      date: "2025",
      img: "/certs/JS1.png",
      link: "/certs/JS1.png",
    },
    {
      title: "CISCO Network Academy",
      org: "JavaScript Essentials 2",
      date: "2025",
      img: "/certs/JS2.png",
      link: "/certs/JS2.png",
    },
    {
      title: "IBM",
      org: "SQL and Relational Databases 101",
      date: "2025",
      img: "/certs/IBM.png",
      link: "/certs/IBM.png",
    },
    {
      title: "CISCO Network Academy",
      org: "Introduction to Modern AI",
      date: "2025",
      img: "/certs/AI.png",
      link: "/certs/AI.png",
    },
  ],
};

const TABS = [
  { key: "other", label: "Tech" },
  { key: "UIUX", label: "UI/UX" },
  { key: "achievements", label: "Achievements" },
];

export default function Certificates() {
  const [tab, setTab] = useState("other");
  const [selectedCert, setSelectedCert] = useState(null);

  const handleTabChange = (nextTab) => {
    setTab(nextTab);
    setSelectedCert(null);
  };

  return (
    <section className="certs-section container">
      <div className="certs-card card">
        <h2>Certificates 🏅</h2>
        <p className="lead">Explore my certifications — Tech & others.</p>

        <div className="certs-tabs">
          {TABS.map((item) => (
            <button
              key={item.key}
              onClick={() => handleTabChange(item.key)}
              className={tab === item.key ? "tab active" : "tab"}
            >
              {item.label}
            </button>
          ))}
        </div>

        <div className="certs-grid">
          <AnimatePresence mode="wait">
            {CERTS[tab].map((c, idx) => (
              <motion.div
                key={`${tab}-${c.title}-${idx}`}
                className="cert card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 0 15px rgba(0, 123, 255, 0.4)",
                }}
              >
                <img src={c.img} alt={c.title} />
                <strong>{c.title}</strong>
                <div className="muted">
                  {c.org} • {c.date}
                </div>

                <div>
                  <button className="btn" onClick={() => setSelectedCert(c)}>
                    View
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
          >
            <motion.img
              src={selectedCert.img}
              alt={selectedCert.title}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
