import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Navbar from "../components/Navbar";
import { useInView } from "../components/useInView";

/* ───────────────────────── Animation helpers ───────────────────────── */
function RevealText({ children, delay = 0, className = "" }) {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "100%", opacity: 0 }}
        animate={inView ? { y: 0, opacity: 1 } : {}}
        transition={{ duration: 1, delay, ease: [0.76, 0, 0.24, 1] }}
      >
        {children}
      </motion.div>
    </div>
  );
}

function FadeIn({ children, delay = 0, className = "", y = 30 }) {
  const [ref, inView] = useInView();
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─────── Reflected symmetrical dark background (shared decor) ─────── */
function SymmetricBg() {
  return (
    <>
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, #1a0e05 0%, #130905 40%, #0d0603 100%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.55] pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 28% 38%, rgba(120,60,20,0.35) 0%, transparent 45%)," +
            "radial-gradient(ellipse at 72% 38%, rgba(120,60,20,0.35) 0%, transparent 45%)," +
            "radial-gradient(ellipse at 50% 85%, rgba(60,25,5,0.5) 0%, transparent 55%)",
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.4] pointer-events-none"
        style={{
          background:
            "radial-gradient(circle at 50% 50%, rgba(0,0,0,0) 35%, rgba(0,0,0,0.55) 100%)",
        }}
      />
    </>
  );
}

/* ────────────────────────────── HERO ─────────────────────────────── */
function HeroSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{
        background:
          "linear-gradient(180deg, #EDDDC7 0%, #E6D4BB 55%, #DFC9AC 100%)",
      }}
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, rgba(180,130,60,0.10) 0%, transparent 65%)",
        }}
      />

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.85, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-20 md:mb-28"
        >
          <img
            src="/img.png"
            alt="Zoharet emblem"
            className="w-[180px] md:w-[210px] h-auto select-none pointer-events-none"
            draggable="false"
          />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.1, delay: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-cormorant text-[#2a1a0a] px-4"
          style={{
            fontSize: "clamp(0.95rem, 1.35vw, 1.2rem)",
            letterSpacing: "0.02em",
            fontWeight: 400,
          }}
        >
          Where jewellery and art become a narrative, and identity is knitted like a living legend.
        </motion.p>
      </motion.div>
    </section>
  );
}

/* ─────────────────────────── ORIGIN ─────────────────────────── */
function OriginSection() {
  return (
    <section className="relative py-28 md:py-44 overflow-hidden">
      <SymmetricBg />

      {/* Watermark — in silver. (left) */}
      <div className="absolute left-0 top-[14%] pointer-events-none select-none overflow-hidden w-full">
        <FadeIn delay={0.1}>
          <p
            className="font-cormorant italic text-cream/[0.12] whitespace-nowrap -ml-6 md:-ml-8"
            style={{ fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 1 }}
          >
            in silver.
          </p>
        </FadeIn>
      </div>

      {/* Watermark — myth sculpted (right bottom) */}
      <div className="absolute right-0 bottom-[12%] pointer-events-none select-none overflow-hidden w-full flex justify-end">
        <FadeIn delay={0.15}>
          <p
            className="font-cormorant italic text-cream/[0.12] whitespace-nowrap -mr-4 md:-mr-8"
            style={{ fontSize: "clamp(3rem, 7vw, 6rem)", lineHeight: 1 }}
          >
            myth sculpted
          </p>
        </FadeIn>
      </div>

      <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-10 text-center">
        <RevealText>
          <h2
            className="font-cormorant font-light text-cream"
            style={{
              fontSize: "clamp(1.75rem, 3.6vw, 2.9rem)",
              letterSpacing: "0.32em",
            }}
          >
            ORIGIN OF THE BRAND
          </h2>
        </RevealText>

        <div
          className="mt-16 md:mt-20 space-y-8 md:space-y-10 font-cormorant text-cream/70"
          style={{ fontSize: "clamp(0.85rem, 1.1vw, 1rem)", lineHeight: 1.8 }}
        >
          <FadeIn delay={0.1}>
            <p>
              Zoharet began not as a brand, but as a question. What if jewellery could carry a mythology of its own?
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <p>
              When the house first approached the Maison, they sought distinction.<br />
              What emerged instead was a universe.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p>
              At the heart of Zoharet lives a woman, not a muse, but an archetype.<br />
              A face sculpted into the identity itself, representing the quiet strength, grace, and power<br />
              carried by women across generations.
            </p>
          </FadeIn>

          <FadeIn delay={0.28}>
            <p className="italic text-cream/65 pt-4" style={{ fontSize: "clamp(0.85rem, 1.05vw, 1rem)" }}>
              she is not one woman,<br />
              she is every woman.
            </p>
          </FadeIn>
        </div>

        <FadeIn delay={0.38}>
          <button className="mt-12 font-cormorant text-cream/80 tracking-[0.35em] text-sm uppercase relative inline-block group">
            DIVE DEEPER
            <span className="absolute left-0 right-0 -bottom-1 h-[1px] bg-cream/50 group-hover:bg-cream transition-colors duration-500" />
          </button>
        </FadeIn>
      </div>
    </section>
  );
}

/* ───────────────────────── Video block (placeholder) ───────────────────── */
function VideoBlock({ variant = "desert" }) {
  const [ref, inView] = useInView({ threshold: 0.15 });

  const bg =
    variant === "desert"
      ? "linear-gradient(160deg, #1e1408 0%, #4a2d10 25%, #8a5a28 50%, #6e4418 75%, #2a1808 100%)"
      : "linear-gradient(180deg, #0a0604 0%, #1a1008 40%, #0d0604 100%)";

  const glow =
    variant === "desert"
      ? "radial-gradient(ellipse at 50% 40%, rgba(230,170,90,0.25) 0%, transparent 55%)"
      : "radial-gradient(ellipse at 50% 45%, rgba(200,170,120,0.12) 0%, transparent 55%)";

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0 }}
      animate={inView ? { opacity: 1 } : {}}
      transition={{ duration: 1.2 }}
      className="relative w-full overflow-hidden"
      style={{ aspectRatio: "16 / 9" }}
    >
      <div className="absolute inset-0" style={{ background: bg }} />
      <div className="absolute inset-0" style={{ background: glow }} />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(0,0,0,0.25) 0%, transparent 40%, transparent 60%, rgba(0,0,0,0.45) 100%)",
        }}
      />
      <div className="absolute inset-0 flex items-center justify-center">
        <motion.h2
          initial={{ opacity: 0, letterSpacing: "0.25em" }}
          animate={inView ? { opacity: 1, letterSpacing: "0.45em" } : {}}
          transition={{ duration: 1.6, delay: 0.2 }}
          className="font-cormorant font-light text-cream/90"
          style={{ fontSize: "clamp(2.75rem, 6vw, 5.5rem)" }}
        >
          VIDEO
        </motion.h2>
      </div>
    </motion.div>
  );
}

/* ─────── VIDEO 1 + MERCURY / FLUIDITY text ─────── */
function VideoMercurySection() {
  return (
    <section className="relative" style={{ background: "#130905" }}>
      <VideoBlock variant="desert" />

      <div className="relative py-20 md:py-28">
        <SymmetricBg />
        <div
          className="relative z-10 max-w-2xl mx-auto px-6 md:px-10 text-center font-cormorant text-cream/70"
          style={{ fontSize: "clamp(0.85rem, 1.05vw, 0.95rem)", lineHeight: 1.9 }}
        >
          <FadeIn>
            <p>
              The first chapter opens on Mercury, a world of heat, fluidity, and transformation.<br />
              Here silver is not material. It is motion. Melting, shaping, healing. from this chapter<br />
              emerged the first design philosophy:
            </p>
          </FadeIn>

          <FadeIn delay={0.15}>
            <p
              className="italic text-cream/75 mt-6 mb-6"
              style={{ fontSize: "clamp(1rem, 1.3vw, 1.2rem)" }}
            >
              fluidity as power.
            </p>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p>
              Subsequent chapters move across planets and civilisations. Neptune, ice, ancient<br />
              Egypt cosmic terrains, each becoming a living archive that informs collections,<br />
              textures, and form.
            </p>
          </FadeIn>

          <FadeIn delay={0.28}>
            <p className="mt-6">
              Jewellery, in the house of Zoharet, is not designed.<br />
              It is discovered through narrative.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ─────── VIDEO 2 + TORA TAPESTRY ─────── */
function VideoToraSection() {
  return (
    <section className="relative" style={{ background: "#130905" }}>
      <VideoBlock variant="pendant" />

      <div className="relative py-20 md:py-28">
        <SymmetricBg />
        <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-10 text-center">
          <FadeIn>
            <p
              className="font-cormorant text-cream/80 tracking-[0.28em] uppercase mb-10"
              style={{ fontSize: "clamp(0.7rem, 0.9vw, 0.85rem)" }}
            >
              The Tora Tapestry
            </p>
          </FadeIn>

          <div
            className="font-cormorant text-cream/70 space-y-5"
            style={{ fontSize: "clamp(0.85rem, 1.05vw, 0.95rem)", lineHeight: 1.9 }}
          >
            <FadeIn delay={0.1}>
              <p>
                To give the mythology form, We introduced the Tora tapestry, a monthly invitation only drop system formed in<br />
                Gold &amp; Precious Stones. Each chapter explores a geography.
              </p>
            </FadeIn>

            <FadeIn delay={0.18}>
              <p className="italic">A civilisation.</p>
            </FadeIn>
            <FadeIn delay={0.22}>
              <p className="italic">A culture.</p>
            </FadeIn>

            <FadeIn delay={0.28}>
              <p>
                From deserts to pyramids, from oceans to constellations, every release becomes a relic of place and time.<br />
                Over the years this evolving archive forms what the Maison envisioned as<br />
                the Treasure Chest of the Earth, a generational vault of stories cast in<br />
                Silver &amp; Gold.
              </p>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ────────── Editorial collection grid — 3 stacked staggered images ────────── */
function EditorialGrid() {
  return (
    <section className="relative py-20 md:py-28 overflow-hidden">
      <SymmetricBg />

      <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-10">
        {/* Image 1 — top centered portrait */}
        <FadeIn>
          <div className="mx-auto w-[55%] md:w-[45%]">
            <div
              className="relative w-full overflow-hidden"
              style={{
                aspectRatio: "3/4",
                background:
                  "linear-gradient(160deg, #6a7a8a 0%, #3a4a55 35%, #26323a 70%, #0f1418 100%)",
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "radial-gradient(ellipse at 55% 35%, rgba(220,180,130,0.35) 0%, transparent 55%)",
                }}
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 55%, rgba(0,0,0,0.6) 100%)",
                }}
              />
            </div>
          </div>
        </FadeIn>

        <div className="h-20 md:h-28" />

        {/* Image 2 — middle centered with "A NEW UNIVERSE" label right */}
        <div className="relative">
          <FadeIn delay={0.1}>
            <div className="mx-auto w-[58%] md:w-[48%]">
              <div
                className="relative w-full overflow-hidden"
                style={{
                  aspectRatio: "3/4",
                  background:
                    "linear-gradient(155deg, #2a1a10 0%, #4a2d1a 35%, #1a0e08 75%, #0c0604 100%)",
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse at 40% 40%, rgba(230,190,130,0.25) 0%, transparent 55%)",
                  }}
                />
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 60%, rgba(0,0,0,0.6) 100%)",
                  }}
                />
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 text-right">
              <p className="font-sans text-[0.55rem] tracking-[0.4em] text-cream/40 uppercase leading-[1.6]">
                A<br />NEW<br />UNIVERSE
              </p>
            </div>
          </FadeIn>
        </div>

        <div className="h-24 md:h-32" />

        {/* Image 3 — small centered with "MAISON NO3" label left + italic caption */}
        <div className="relative">
          <FadeIn delay={0.1}>
            <div className="mx-auto w-[40%] md:w-[32%]">
              <div
                className="relative w-full overflow-hidden"
                style={{
                  aspectRatio: "3/4",
                  background:
                    "linear-gradient(160deg, #2a0e04 0%, #5a1e08 35%, #2a0a04 70%, #0a0402 100%)",
                }}
              >
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse at 55% 55%, rgba(255,140,50,0.35) 0%, transparent 55%)",
                  }}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg width="44" height="44" viewBox="0 0 44 44" fill="none">
                    <polygon
                      points="22,6 38,16 38,30 22,40 6,30 6,16"
                      stroke="#F5F0E8"
                      strokeWidth="0.8"
                      fill="rgba(245,240,232,0.18)"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={0.2}>
            <div className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2">
              <p className="font-sans text-[0.55rem] tracking-[0.4em] text-cream/40 uppercase leading-[1.6]">
                MAISON<br />NO3
              </p>
            </div>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p
              className="mt-8 text-center font-cormorant italic text-cream/55 leading-relaxed"
              style={{ fontSize: "clamp(0.8rem, 0.95vw, 0.9rem)" }}
            >
              Some brands build collections-<br />
              Some brands build worlds.<br />
              Zoharet does the latter.
            </p>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

/* ─────────── MORE / PROJECTS ─────────── */
function MoreProjectsSection() {
  return (
    <section className="relative py-32 md:py-48 overflow-hidden">
      <SymmetricBg />

      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse 45% 55% at 50% 40%, rgba(140,70,25,0.28) 0%, transparent 60%)",
        }}
      />

      <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-10 text-center">
        <RevealText>
          <h2
            className="font-cormorant font-light text-cream leading-[1.05]"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.75rem)",
              letterSpacing: "0.18em",
            }}
          >
            MORE
          </h2>
        </RevealText>
        <RevealText delay={0.08}>
          <h2
            className="font-cormorant font-light text-cream leading-[1.05] mt-2"
            style={{
              fontSize: "clamp(2.5rem, 6vw, 4.75rem)",
              letterSpacing: "0.18em",
            }}
          >
            PROJECTS
          </h2>
        </RevealText>

        <FadeIn delay={0.3}>
          <p
            className="mt-6 font-cormorant text-cream/45 tracking-[0.12em]"
            style={{ fontSize: "clamp(0.7rem, 0.85vw, 0.82rem)" }}
          >
            Explore our world of Visual and Interactive Design
          </p>
        </FadeIn>
      </div>
    </section>
  );
}

/* ─────────────────────────── Footer ─────────────────────────── */
function ZoharetFooter() {
  return (
    <footer className="py-6 bg-[#0a0502]">
      <div className="max-w-6xl mx-auto px-6 md:px-10 flex items-center justify-between gap-4 font-sans text-[0.52rem] tracking-[0.28em] text-cream/30 uppercase">
        <span>back on top</span>
        <span>2026©Maison No.3 all rights reserved</span>
        <span>follow us</span>
      </div>
    </footer>
  );
}

/* ────────────────────────────── PAGE ────────────────────────────── */
export default function ZoharetPage() {
  return (
    <div className="min-h-screen" style={{ background: "#0d0603", color: "#F5F0E8" }}>
      <Navbar />
      <HeroSection />
      <OriginSection />
      <VideoMercurySection />
      <VideoToraSection />
      <EditorialGrid />
      <MoreProjectsSection />
      <ZoharetFooter />
    </div>
  );
}
