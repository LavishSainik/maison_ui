import React, { useRef, useState } from "react";
import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import Navbar from "../components/Navbar";
import { useInView } from "../components/useInView";

/* ───────────────────────── Animation helpers ───────────────────────── */
function RevealText({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "105%", opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, delay, ease: [0.76, 0, 0.24, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function FadeIn({ children, delay = 0, className = "", direction = "up" }) {
  const [ref, inView] = useInView();
  const initial =
    direction === "up"
      ? { opacity: 0, y: 40 }
      : direction === "left"
      ? { opacity: 0, x: -40 }
      : direction === "right"
      ? { opacity: 0, x: 40 }
      : { opacity: 0 };
  return (
    <motion.div
      ref={ref}
      initial={initial}
      animate={inView ? { opacity: 1, y: 0, x: 0 } : {}}
      transition={{ duration: 0.9, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ────────────────────────────── HERO ─────────────────────────────── */
/* Black bg, "LA MAISON" left-aligned, botanical art top-right, circular
   portrait centered below. */
function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen bg-obsidian flex flex-col overflow-hidden"
    >
      {/* Decorative botanical illustration — top right corner */}
      <div
        className="absolute top-0 right-0 w-52 md:w-80 h-full pointer-events-none"
        style={{ opacity: 0.14 }}
      >
        <svg
          viewBox="0 0 300 760"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          <path
            d="M180 0 Q220 90 170 170 Q135 230 178 310 Q210 370 162 450 Q128 515 158 590 Q182 650 145 740"
            stroke="#C9A96E"
            strokeWidth="0.9"
            fill="none"
          />
          {[
            [170, 90, 65, 26, -38],
            [198, 84, 50, 20, 22],
            [155, 195, 70, 27, -32],
            [188, 188, 52, 20, 28],
            [158, 310, 65, 25, -40],
            [185, 304, 47, 18, 30],
            [152, 415, 60, 23, -36],
            [178, 408, 44, 17, 26],
            [150, 510, 55, 20, -42],
            [172, 503, 40, 15, 32],
            [148, 598, 50, 19, -38],
            [166, 592, 37, 14, 28],
            [146, 680, 45, 17, -34],
          ].map(([cx, cy, rx, ry, rot], i) => (
            <ellipse
              key={i}
              cx={cx}
              cy={cy}
              rx={rx}
              ry={ry}
              stroke="#C9A96E"
              strokeWidth={i % 2 === 0 ? "0.7" : "0.5"}
              fill="none"
              transform={`rotate(${rot} ${cx} ${cy})`}
            />
          ))}
          {[105, 210, 320, 422, 516, 606, 698].map((y, i) => (
            <g key={i}>
              <circle
                cx={i % 2 === 0 ? 176 : 156}
                cy={y}
                r="5.5"
                stroke="#C9A96E"
                strokeWidth="0.7"
                fill="none"
              />
              <circle
                cx={i % 2 === 0 ? 176 : 156}
                cy={y}
                r="2"
                fill="#C9A96E"
                opacity="0.5"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* Hero text — left aligned */}
      <div className="relative z-10 flex flex-col justify-center px-8 md:px-20 pt-32 pb-8 flex-shrink-0">
        <div className="overflow-hidden">
          <motion.h1
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, delay: 0.2, ease: [0.76, 0, 0.24, 1] }}
            className="font-cormorant font-light text-cream leading-none"
            style={{ fontSize: "clamp(3.5rem, 9vw, 7.5rem)", letterSpacing: "0.06em" }}
          >
            LA MAISON
          </motion.h1>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.75 }}
          className="mt-4 font-cormorant italic text-sm text-cream/45 tracking-wide max-w-xs leading-relaxed"
        >
          A house shaped by intention,
          <br />
          practice, and time.
        </motion.p>
      </div>

      {/* Circle portrait — centered */}
      <motion.div
        style={{ y: imgY }}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.3, delay: 0.5 }}
        className="relative z-10 mx-auto mt-4 mb-20 rounded-full overflow-hidden flex-shrink-0"
      >
        <div
          className="relative"
          style={{
            width: "clamp(220px, 28vw, 340px)",
            height: "clamp(220px, 28vw, 340px)",
            border: "1px solid rgba(201,169,110,0.12)",
            borderRadius: "50%",
            overflow: "hidden",
          }}
        >
          {/* Warm brownish-red portrait placeholder matching Figma */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at 42% 28%, #b25240 0%, #6a2418 30%, #3a1408 65%, #1a0604 100%)",
            }}
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "radial-gradient(ellipse at 38% 22%, rgba(230,150,100,0.35) 0%, transparent 52%)",
            }}
          />
          {/* Silhouette hint */}
          <div
            className="absolute bottom-0 left-1/2 -translate-x-1/2"
            style={{
              width: "55%",
              height: "70%",
              background:
                "radial-gradient(ellipse at 50% 80%, rgba(10,4,2,0.75) 0%, transparent 65%)",
            }}
          />
        </div>
      </motion.div>
    </section>
  );
}

/* ─────────────────── Selected Domains ─────────────────── */
function DomainsSection() {
  const domains = [
    "Gems & Jewelry",
    "Fashion",
    "Lifestyle",
    "Real Estate, Architecture & Interiors",
    "Automotive",
    "Food & Beverage",
    "FMCG",
    "Events",
  ];

  return (
    <section className="bg-obsidian py-24 md:py-36">
      <div className="max-w-3xl mx-auto px-6 md:px-16 text-center">
        <FadeIn>
          <p
            className="font-cormorant font-light text-cream tracking-[0.32em] mb-4"
            style={{ fontSize: "clamp(1.25rem, 2vw, 1.75rem)" }}
          >
            SELECTED DOMAINS
          </p>
          <p className="font-cormorant text-cream/45 text-sm mb-14">
            A refined dialogue between creative expression and strategic intent.
          </p>
        </FadeIn>

        <div>
          {domains.map((domain, i) => (
            <motion.div
              key={domain}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.055, duration: 0.5 }}
              className="group border-b border-cream/[0.08] py-4 flex items-center justify-center hover:border-cream/15 transition-colors duration-400 cursor-default"
            >
              <span className="font-cormorant text-base md:text-lg font-light text-cream/65 group-hover:text-cream/90 transition-colors duration-400">
                {domain}
              </span>
            </motion.div>
          ))}
          {/* extra line under last item */}
          <div className="border-b border-cream/[0.08]" />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── Our Disciplines ─────────────────── */
/* Cream bg, "OUR DISCIPLINES" heading left, accordion with circular → arrow
   buttons right. Botanical decoration left side. */
function DisciplinesSection() {
  const disciplines = [
    { name: "BRANDING", desc: "Identity systems, brand strategy, visual language and positioning." },
    { name: "TECHNOLOGY", desc: "Digital platforms, interfaces, and technology-driven innovation." },
    { name: "MARKETING", desc: "Campaign architecture, media planning, and performance marketing." },
    { name: "CREATIVE SUITE", desc: "Photography, film, editorial direction, and creative production." },
    { name: "PUBLIC RELATIONS", desc: "Narrative building, press relations, and cultural positioning." },
    { name: "EVENT & EXPERIENCES", desc: "Immersive brand productions, activations, and experiential design." },
    { name: "CONSULTING", desc: "Strategic advisory, brand positioning, and growth frameworks." },
  ];

  const [openIndex, setOpenIndex] = useState(null);

  return (
    <section
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #F0EAE0 0%, #EADFCD 100%)" }}
    >
      {/* Ornate baroque botanical watermark — left side */}
      <div
        className="absolute left-0 top-0 bottom-0 w-[48%] pointer-events-none overflow-hidden"
        style={{ opacity: 0.16 }}
      >
        <svg
          viewBox="0 0 500 900"
          fill="none"
          className="absolute left-0 top-0 h-full w-auto"
        >
          {/* Architectural column */}
          <rect x="40" y="80" width="40" height="740" stroke="#2d2418" strokeWidth="1.5" fill="none" />
          <rect x="30" y="60" width="60" height="24" stroke="#2d2418" strokeWidth="1.5" fill="none" />
          <rect x="30" y="820" width="60" height="24" stroke="#2d2418" strokeWidth="1.5" fill="none" />
          {/* Main vine */}
          <path
            d="M120 40 Q200 120 140 220 Q80 320 170 420 Q250 500 150 600 Q70 700 180 820 Q230 870 200 900"
            stroke="#2d2418"
            strokeWidth="1.4"
            fill="none"
          />
          <path
            d="M130 60 Q220 100 180 180 Q130 240 220 300 Q290 350 210 420 Q130 490 240 560 Q310 610 230 690 Q160 760 260 830"
            stroke="#2d2418"
            strokeWidth="0.9"
            fill="none"
            opacity="0.7"
          />
          {/* Leaf clusters */}
          {[
            [150, 120, 60, -35],
            [200, 130, 48, 25],
            [140, 240, 65, -40],
            [205, 228, 52, 28],
            [180, 360, 62, -32],
            [240, 350, 50, 30],
            [160, 470, 58, -38],
            [220, 460, 48, 26],
            [195, 580, 55, -35],
            [250, 570, 45, 28],
            [175, 690, 50, -30],
            [230, 680, 42, 24],
            [210, 790, 48, -36],
          ].map(([cx, cy, rx, rot], i) => (
            <g key={i}>
              <ellipse
                cx={cx}
                cy={cy}
                rx={rx}
                ry={rx * 0.4}
                stroke="#2d2418"
                strokeWidth="0.9"
                fill="none"
                transform={`rotate(${rot} ${cx} ${cy})`}
              />
              <path
                d={`M ${cx - rx * 0.8} ${cy} Q ${cx} ${cy - rx * 0.3} ${cx + rx * 0.8} ${cy}`}
                stroke="#2d2418"
                strokeWidth="0.5"
                fill="none"
                transform={`rotate(${rot} ${cx} ${cy})`}
              />
            </g>
          ))}
          {/* Grape / berry clusters */}
          {[150, 270, 390, 510, 625, 745].map((y, i) => (
            <g key={i} transform={`translate(${i % 2 === 0 ? 220 : 160}, ${y})`}>
              {[
                [0, 0],
                [10, 6],
                [-8, 8],
                [4, 14],
                [-2, 18],
                [12, 20],
              ].map(([x, yy], j) => (
                <circle key={j} cx={x} cy={yy} r="4" stroke="#2d2418" strokeWidth="0.7" fill="none" />
              ))}
            </g>
          ))}
          {/* Small cherub-like circular ornament */}
          <circle cx="180" cy="430" r="28" stroke="#2d2418" strokeWidth="0.9" fill="none" opacity="0.6" />
          <circle cx="180" cy="430" r="18" stroke="#2d2418" strokeWidth="0.6" fill="none" opacity="0.5" />
        </svg>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-20 items-start">
          {/* Left — title block */}
          <div className="md:sticky md:top-32 self-start">
            <RevealText>
              <h2
                className="font-cormorant font-light text-[#2d2418] leading-[1.05] tracking-[0.06em]"
                style={{ fontSize: "clamp(3rem, 6.5vw, 5.5rem)" }}
              >
                OUR
                <br />
                DISCIPLINES
              </h2>
            </RevealText>
          </div>

          {/* Right — accordion with circular arrow buttons */}
          <div>
            {disciplines.map((disc, i) => (
              <motion.div
                key={disc.name}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.055, duration: 0.5 }}
                className="border-b border-[#2d2418]/[0.15]"
              >
                <button
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full flex items-center justify-between py-5 text-left group"
                >
                  <span className="font-cormorant text-[#2d2418]/85 group-hover:text-[#2d2418] tracking-[0.18em] uppercase transition-colors duration-300"
                        style={{ fontSize: "clamp(0.85rem, 1vw, 1rem)" }}>
                    {disc.name}
                  </span>
                  <motion.span
                    animate={{ rotate: openIndex === i ? 90 : 0 }}
                    transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="flex-shrink-0 ml-4 w-9 h-9 rounded-full border border-[#2d2418]/25 flex items-center justify-center text-[#2d2418]/70 group-hover:border-[#2d2418]/55 group-hover:text-[#2d2418] transition-colors duration-300"
                  >
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                      <path
                        d="M2 7 H11 M8 4 L11 7 L8 10"
                        stroke="currentColor"
                        strokeWidth="1.1"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </motion.span>
                </button>

                <AnimatePresence>
                  {openIndex === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
                      className="overflow-hidden"
                    >
                      <p className="font-garamond text-sm text-[#2d2418]/55 italic pb-5 leading-relaxed">
                        {disc.desc}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── Clientele (minimal) ─────────────────── */
/* Dark bg, just "CLIENTELE" header + subtitle, with generous breathing room */
function ClienteleSection() {
  return (
    <section className="bg-obsidian py-32 md:py-48 overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 md:px-16 text-center">
        <FadeIn>
          <p
            className="font-cormorant font-light text-cream tracking-[0.32em] mb-4"
            style={{ fontSize: "clamp(1.25rem, 2vw, 1.75rem)" }}
          >
            CLIENTELE
          </p>
          <p className="font-cormorant italic text-cream/45 text-sm leading-relaxed max-w-sm mx-auto">
            A considered body of work created alongside brands
            <br />
            who value depth and distinction.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─────────────────── Client Reflections ─────────────────── */
/* Dark bg header, then 3×2 grid of SOLID CREAM cards with dark text */
function TestimonialsSection() {
  const cards = Array.from({ length: 6 });

  return (
    <section className="bg-obsidian pt-12 pb-24 md:pt-20 md:pb-36">
      <div className="max-w-6xl mx-auto px-6 md:px-16">
        <FadeIn className="text-center mb-16">
          <p
            className="font-cormorant font-light text-cream tracking-[0.32em] mb-4"
            style={{ fontSize: "clamp(1.25rem, 2vw, 1.75rem)" }}
          >
            CLIENT REFLECTIONS
          </p>
          <p className="font-cormorant italic text-cream/45 text-sm tracking-wide">
            Reflections from those we have worked alongside.
          </p>
        </FadeIn>

        {/* 3×2 solid cream card grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
          {cards.map((_, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.65 }}
              className="flex flex-col p-6 md:p-7"
              style={{
                background: "#EDE6DA",
                minHeight: "220px",
              }}
            >
              <p className="font-cormorant text-[#2d2418]/80 text-sm">Name</p>
              <div className="flex-1" />
              <p className="font-cormorant text-[#2d2418]/75 text-sm leading-relaxed mt-6">
                Its always a luxury
                <br />
                experiance!
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── Contact ─────────────────── */
/* Obsidian bg, big CONTACT serif, italic subtitle, ornate baroque decoration */
function ContactSection() {
  return (
    <section
      id="contact"
      className="relative py-28 md:py-40 overflow-hidden bg-obsidian"
    >
      {/* Ornate baroque decoration — mirrored both sides behind text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <svg
          viewBox="0 0 1200 500"
          fill="none"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
          style={{ opacity: 0.22 }}
        >
          {/* Left mirror group */}
          <g stroke="#C9A96E" strokeWidth="0.8" fill="none" opacity="0.7">
            <path d="M100 250 Q180 180 150 100 Q130 50 200 40 Q260 35 240 110 Q220 170 290 160 Q340 155 320 220 Q300 270 370 280" />
            <path d="M140 280 Q220 230 200 160 Q185 110 255 100 Q300 95 285 170 Q270 220 340 215 Q380 210 365 270" />
            <ellipse cx="180" cy="120" rx="30" ry="12" transform="rotate(-25 180 120)" />
            <ellipse cx="220" cy="100" rx="24" ry="10" transform="rotate(30 220 100)" />
            <ellipse cx="260" cy="180" rx="32" ry="14" transform="rotate(-20 260 180)" />
            <ellipse cx="310" cy="230" rx="28" ry="11" transform="rotate(25 310 230)" />
            <circle cx="155" cy="150" r="4" />
            <circle cx="210" cy="140" r="3" />
            <circle cx="275" cy="205" r="4" />
            <circle cx="325" cy="260" r="3" />
            <path d="M80 350 Q160 320 140 260 Q125 220 200 215 Q255 210 240 280 Q225 325 295 320" />
            <path d="M120 400 Q210 370 190 310 Q175 265 250 260 Q310 255 290 330" />
          </g>
          {/* Right mirror group */}
          <g
            stroke="#C9A96E"
            strokeWidth="0.8"
            fill="none"
            opacity="0.7"
            transform="translate(1200 0) scale(-1 1)"
          >
            <path d="M100 250 Q180 180 150 100 Q130 50 200 40 Q260 35 240 110 Q220 170 290 160 Q340 155 320 220 Q300 270 370 280" />
            <path d="M140 280 Q220 230 200 160 Q185 110 255 100 Q300 95 285 170 Q270 220 340 215 Q380 210 365 270" />
            <ellipse cx="180" cy="120" rx="30" ry="12" transform="rotate(-25 180 120)" />
            <ellipse cx="220" cy="100" rx="24" ry="10" transform="rotate(30 220 100)" />
            <ellipse cx="260" cy="180" rx="32" ry="14" transform="rotate(-20 260 180)" />
            <ellipse cx="310" cy="230" rx="28" ry="11" transform="rotate(25 310 230)" />
            <circle cx="155" cy="150" r="4" />
            <circle cx="210" cy="140" r="3" />
            <circle cx="275" cy="205" r="4" />
            <circle cx="325" cy="260" r="3" />
            <path d="M80 350 Q160 320 140 260 Q125 220 200 215 Q255 210 240 280 Q225 325 295 320" />
            <path d="M120 400 Q210 370 190 310 Q175 265 250 260 Q310 255 290 330" />
          </g>
        </svg>
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-16 text-center">
        <RevealText>
          <h2
            className="font-cormorant font-light text-cream"
            style={{ fontSize: "clamp(3.5rem, 10vw, 8rem)", letterSpacing: "0.12em" }}
          >
            CONTACT
          </h2>
        </RevealText>

        <FadeIn delay={0.28}>
          <p className="mt-5 font-cormorant italic text-cream/45 text-sm tracking-wide max-w-md mx-auto leading-relaxed">
            We begin with an understanding, a conversation that brings clarity before form.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─────────────────── Footer ─────────────────── */
function MaisonFooter() {
  return (
    <footer className="py-6 bg-obsidian">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between gap-4 font-sans text-[0.52rem] tracking-[0.28em] text-cream/30 uppercase">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="hover:text-cream/60 transition-colors duration-300"
        >
          back on top
        </button>
        <span>2026©Maison No.3 all rights reserved</span>
        <span>follow us</span>
      </div>
    </footer>
  );
}

/* ─────────────────────────── MAIN ─────────────────────────── */
export default function MaisonAboutPage() {
  return (
    <div className="min-h-screen bg-obsidian text-cream">
      <Navbar />
      <HeroSection />
      <DomainsSection />
      <DisciplinesSection />
      <ClienteleSection />
      <TestimonialsSection />
      <ContactSection />
      <MaisonFooter />
    </div>
  );
}
