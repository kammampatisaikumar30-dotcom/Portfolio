import React from "react";
import { motion } from "framer-motion";
import { FaUniversity, FaSchool, FaGraduationCap } from "react-icons/fa";
import { quickLinks } from "../constants/quickLinks";

const AboutMe = () => {
  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: "radial-gradient(circle at top, #0d0d0d, #000)",
        color: "white",
        padding: "3rem 1rem",
      }}
    >
      {/* --- About Me + Education Section --- */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        style={{
          width: "100%",
          maxWidth: "1100px",
          textAlign: "left",
          marginTop: "1rem",
          lineHeight: 1.8,
          background: "rgba(255,255,255,0.04)",
          padding: "3rem 3.5rem",
          borderRadius: "18px",
          boxShadow: "0 0 25px rgba(0,255,200,0.08)",
          backdropFilter: "blur(10px)",
        }}
      >
        {/* --- Header --- */}
        <h2
          style={{
            fontSize: "1.9rem",
            marginBottom: "1.2rem",
            background: "linear-gradient(90deg, var(--accent), var(--accent-2))",
            WebkitBackgroundClip: "text",
            color: "transparent",
          }}
        >
          About Me
        </h2>

        {/* --- Description --- */}
{/* --- Description --- */}
{/* --- Description --- */}
<p
  style={{
    fontSize: "1.1rem",
    color: "rgba(255,255,255,0.85)",
    marginBottom: "1rem",
    lineHeight: "1.8",
  }}
>
  Hi, I'm <strong style={{ color: "#38bdf8" }}>Sai Kumar</strong>, a passionate Full Stack Developer and Computer Science Engineering student at Sreenidhi Institute of Science and Technology.
I enjoy building practical, user-focused applications and turning ideas into real-world solutions through technology. I have hands-on experience with **Java, Python, JavaScript, Spring Boot, Django, React, and MySQL**, along with a strong foundation in Data Structures, Object-Oriented Programming, DBMS, and REST APIs.
I have developed projects such as **ConnectSphere**, a full-stack social networking platform, **Subscriptly**, a subscription management platform, and **IntelliBot**, an AI-powered conversational chatbot. These projects have helped me strengthen my problem-solving, development, and database management skills.
I am always eager to explore new technologies, learn continuously, and take on challenging opportunities. My goal is to become a skilled software engineer and build impactful products that solve real-world problems.
I believe in learning by building, improving through challenges, and growing with every opportunity.
</p>

<p
  style={{
    fontSize: "1.1rem",
    color: "rgba(255,255,255,0.8)",
    marginBottom: "1rem",
    lineHeight: "1.8",
  }}
>
  My software development background shapes how I build applications. When I develop a feature, I think about how the frontend interacts with the backend, how data flows between components, and how the application stores and manages information. I focus on writing clean, efficient code while building scalable, user-friendly solutions that solve real-world problems
</p>

<p
  style={{
    fontSize: "1.1rem",
    color: "rgba(255,255,255,0.8)",
    lineHeight: "1.8",
  }}
>
  I'm a B.Tech Computer Science and Engineering student looking for
  <strong style={{ color: "#38bdf8" }}> Software Developer , Full-stack, Front-end, and Back-end development </strong>
  roles.
</p>

        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            gap: "1.5rem",
            marginTop: "2.2rem",
          }}
        >
          {quickLinks.map((item) => (
            <motion.a
              key={item.title}
              href={item.link}
              title={item.title}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.15, rotate: 5 }}
              transition={{ type: "spring", stiffness: 250 }}
              style={{ display: "inline-flex", alignItems: "center", justifyContent: "center" }}
            >
              {item.icon ? (
                <item.icon className="quick-link-img quick-link-logo" aria-label={item.title} />
              ) : (
              <motion.img
                src={item.img}
                alt={item.title}
                whileHover={{ filter: "drop-shadow(0 0 15px var(--accent)) brightness(1.2)" }}
                style={{ width: 50, height: 50, borderRadius: "50%", objectFit: "cover", filter: "brightness(0.9)" }}
              />
              )}
            </motion.a>
          ))}
        </div>

        {/* --- Education Section --- */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          style={{ marginTop: "3rem" }}
        >
          <h3
            style={{
              fontSize: "1.6rem",
              marginBottom: "1.5rem",
              background:
                "linear-gradient(90deg, var(--accent), var(--accent-2))",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            Education
          </h3>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "1.2rem",
            }}
          >
            {/* --- Education Card 1 --- */}
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 25px rgba(0,255,200,0.15)",
              }}
              transition={{ duration: 0.3 }}
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: "14px",
                padding: "1.5rem 2rem",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 0 15px rgba(0,255,200,0.05)",
                display: "flex",
                alignItems: "center",
                gap: "1.2rem",
              }}
            >
              <FaUniversity size={40} color="var(--accent)" />
              <div>
                <h4
                  style={{
                    color: "var(--accent)",
                    marginBottom: "0.4rem",
                    fontSize: "1.25rem",
                  }}
                >
                  B.Tech in Computer Science and Engineering
                </h4>
                <p
                  style={{
                    color: "rgba(255,255,255,0.85)",
                    marginBottom: "0.2rem",
                  }}
                >
                  <strong>SNIST (Sreenidhi Institute of Science & Technology)</strong> — Hyderabad,
                  Telangana
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>
                  4th Year (Pursuing) | CGPA : 8.47
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>2024 – 2027</p>
              </div>
            </motion.div>

            {/* --- Education Card 2 --- */}
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 25px rgba(0,255,200,0.15)",
              }}
              transition={{ duration: 0.3 }}
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: "14px",
                padding: "1.5rem 2rem",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 0 15px rgba(0,255,200,0.05)",
                display: "flex",
                alignItems: "center",
                gap: "1.2rem",
              }}
            >
              <FaGraduationCap size={38} color="var(--accent)" />
              <div>
                <h4
                  style={{
                    color: "var(--accent)",
                    marginBottom: "0.4rem",
                    fontSize: "1.25rem",
                  }}
                >
                  State Board of Technical Education & Training (Diploma)
                </h4>
                <p
                  style={{
                    color: "rgba(255,255,255,0.85)",
                    marginBottom: "0.2rem",
                  }}
                >
                  <strong>Govt Polytechnic Nalgonda</strong> — Nalgonda
                  , Telangana
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>
                  SBTET | Percentage: 80%
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>Completed in 2024</p>
              </div>
            </motion.div>

            {/* --- Education Card 3 --- */}
            <motion.div
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 25px rgba(0,255,200,0.15)",
              }}
              transition={{ duration: 0.3 }}
              style={{
                background: "rgba(255,255,255,0.05)",
                borderRadius: "14px",
                padding: "1.5rem 2rem",
                border: "1px solid rgba(255,255,255,0.08)",
                boxShadow: "0 0 15px rgba(0,255,200,0.05)",
                display: "flex",
                alignItems: "center",
                gap: "1.2rem",
              }}
            >
              <FaSchool size={36} color="var(--accent)" />
              <div>
                <h4
                  style={{
                    color: "var(--accent)",
                    marginBottom: "0.4rem",
                    fontSize: "1.25rem",
                  }}
                >
                  SSC (10th Grade)
                </h4>
                <p
                  style={{
                    color: "rgba(255,255,255,0.85)",
                    marginBottom: "0.2rem",
                  }}
                >
                  <strong>Shivani High School</strong> — Miryalaguda,
                  Nalgonda
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>
                  Gujarat Board | Percentage: 95%
                </p>
                <p style={{ color: "rgba(255,255,255,0.7)" }}>Completed in 2021</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AboutMe;
