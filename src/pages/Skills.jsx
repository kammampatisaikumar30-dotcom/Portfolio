import React from "react";
import { motion } from "framer-motion";
import "./Skills.css";

import { SKILLS, ROWS } from "../constants/skills";

export default function Skills() {
  const stageRef = React.useRef(null);

  React.useLayoutEffect(() => {
    const stage = stageRef.current;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame, previousWidth;

    function layout() {
      const width = stage.clientWidth;
      if (!width || width === previousWidth) return;
      previousWidth = width;
      cancelAnimationFrame(frame);
      const size = stage.firstElementChild.offsetWidth;
      const gap = size + 14;
      const maxX = Math.max(0, width - size - 28);
      let height = Math.max(470, Math.ceil(SKILLS.length * gap * gap * 1.65 / width));
      const dots = [];
      const clear = (dot, x, y) => dots.every(other =>
        dot === other || Math.hypot(x - other.x, y - other.y) >= gap
      );
      function steer(dot) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 10 + Math.random() * 12;
        dot.vx = Math.cos(angle) * speed;
        dot.vy = Math.sin(angle) * speed;
        dot.turn = 3 + Math.random() * 6;
      }
      function draw(dot) {
        dot.el.style.translate = dot.x + "px " + dot.y + "px";
      }
      for (const el of stage.children) {
        const dot = { el };
        // Expand the panel if a narrow screen leaves no free space.
        for (let attempt = 1; ; attempt++) {
          dot.x = 14 + Math.random() * maxX;
          dot.y = 14 + Math.random() * (height - size - 28);
          if (clear(dot, dot.x, dot.y)) break;
          if (attempt === 300) {
            dot.y = height;
            height += gap;
            break;
          }
        }
        steer(dot);
        draw(dot);
        dots.push(dot);
      }
      stage.style.height = height + "px";
      let last = performance.now();
      function tick(now) {
        const dt = Math.min((now - last) / 1000, 0.05);
        last = now;
        for (const dot of dots) {
          if (dot.el.matches(":hover")) continue;
          dot.turn -= dt;
          if (dot.turn <= 0) steer(dot);
          const x = dot.x + dot.vx * dt;
          const y = dot.y + dot.vy * dt;
          if (x < 14 || x > maxX + 14 || y < 14 || y > height - size - 14 || !clear(dot, x, y)) {
            steer(dot);
            continue;
          }
          dot.x = x;
          dot.y = y;
          draw(dot);
        }
        frame = requestAnimationFrame(tick);
      }
      if (!reduced.matches) frame = requestAnimationFrame(tick);
    }
    function reset() {
      previousWidth = undefined;
      layout();
    }
    layout();
    const observer = new ResizeObserver(layout);
    observer.observe(stage);
    reduced.addEventListener("change", reset);
    return () => {
      observer.disconnect();
      reduced.removeEventListener("change", reset);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section className="skills-container" id="skills">
      {/* Header */}
      <motion.div
        className="skills-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h2 className="text-5xl text-cyan-400 font-semibold mb-3">My Skills</h2>
        <div className="w-28 h-[2px] bg-cyan-400 mx-auto mb-6"></div>
        <p className="text-gray-400 text-lg max-w-xl mx-auto">
          I build React frontends and work with Node.js, Spring Boot, and Flask on the backend.
        </p>
      </motion.div>

      {/* Floating Orbs with page-load + hover highlight animation */}
      <motion.div
        ref={stageRef}
        className="skills-stage relative mx-auto mb-20"
        initial={{ opacity: 0, scale: 0.9 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        style={{
          width: "100%",
          boxSizing: "border-box",
          borderRadius: "25px",
          background: "radial-gradient(circle at 50% 50%, #0a0a0a, #101010)",
          overflow: "hidden",
          boxShadow: "inset 0 0 60px rgba(0,255,255,0.07)",
          position: "relative",
        }}
      >
        {SKILLS.map((s, i) => (
          <motion.div
            key={s.name}
            className="skill-circle"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: "easeOut" }}
            whileHover={{
              scale: 1.15,
              boxShadow: "0 0 35px 10px rgba(0,255,255,0.6)",
              background: "rgba(0,255,255,0.12)",
            }}
            style={{
              width: "110px",
              height: "110px",
              borderRadius: "50%",
              position: "absolute", left: 0, top: 0,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              background: "rgba(0,255,255,0.06)",
              border: "1px solid rgba(0,255,255,0.25)",
              backdropFilter: "blur(8px)",
              cursor: "pointer",
              transition: "box-shadow 0.4s ease, background 0.4s ease",
            }}
          >
            <motion.img
              src={s.logo}
              alt={s.name}
              style={{
                width: "50px",
                height: "50px",
                objectFit: "contain",
                filter: "drop-shadow(0 0 8px rgba(0,255,255,0.4)) brightness(1.2)",
                marginBottom: "5px",
              }}
              whileHover={{
                filter: "drop-shadow(0 0 12px rgba(0,255,255,0.9)) brightness(1.6)",
                rotate: [0, 6, -6, 0],
                transition: { duration: 0.5 },
              }}
            />
            <span
              style={{
                color: "rgba(180,255,255,0.9)",
                fontSize: "13px",
                fontWeight: 500,
                letterSpacing: "0.3px",
              }}
            >
              {s.name}
            </span>
          </motion.div>
        ))}
      </motion.div>

      {/* Skills Table (Text Section) */}
      <div className="skills-table">
        {ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="skills-row">
            {row.map((col, colIndex) => (
              <motion.div
                key={col.title}
                className="skill-box"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ scale: 1.05 }}
                transition={{
                  duration: 0.6,
                  delay: (rowIndex + colIndex) * 0.1,
                }}
              >
                <h3>{col.title}</h3>
                <ul>
                  {col.items.map((item, i) => (
                    <motion.li key={i} whileHover={{ x: 6, color: "#00ffc8" }}>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
