import React, { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiGlobalLine,
  RiShieldCheckLine,
  RiCompass3Line,
  RiEyeLine,
  RiFileList3Line,
  RiShipLine,
  RiCheckboxCircleLine,
  RiAwardLine,
  RiTeamLine,
  RiTimeLine,
  RiMapPinLine,
  RiBuilding2Line,
} from "@remixicon/react";
import Footer from "../footer/footer";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Different Pexels Hero Media (Distinct from Home.jsx)
const ABOUT_HERO_POSTER =
  "https://images.pexels.com/photos/3063470/pexels-photo-3063470.jpeg?auto=compress&cs=tinysrgb&w=1920";

const ABOUT_HERO_VIDEOS = [
  'https://www.pexels.com/download/video/6618034/'
];

const OVERVIEW_IMAGE =
  "https://images.pexels.com/photos/236748/pexels-photo-236748.jpeg?auto=compress&cs=tinysrgb&w=1200";

const CORE_VALUES = [
  {
    icon: RiShieldCheckLine,
    title: "Verified Supply Integrity",
    desc: "Every garment factory, sugar mill, and agro producer is screened for production capacity, export track record, and consistency before onboarding.",
  },
  {
    icon: RiFileList3Line,
    title: "Transparent Documentation",
    desc: "Clean commercial invoices, packing lists, certificates of origin, and inspection reports prepared accurately to avoid port holds.",
  },
  {
    icon: RiTeamLine,
    title: "Long-Term Trade Partnerships",
    desc: "We prioritize repeatable supply contracts over one-off spot deals—aligning pricing, specifications, and delivery schedules with your growth.",
  },
  {
    icon: RiTimeLine,
    title: "Execution Discipline",
    desc: "Clear communication across supplier production, container loading, customs clearance, and vessel tracking until discharge.",
  },
];

const OPERATING_PILLARS = [
  {
    label: "Trade Terms Supported",
    title: "FOB, CIF, CFR & Ex-Works",
    desc: "Flexible contract structures tailored to your freight forwarder setup or handled end-to-end by our logistics desk.",
    icon: RiShipLine,
  },
  {
    label: "Quality Assurance",
    title: "Pre-Shipment Verification",
    desc: "Lot checks, moisture/grade reports, and packing verification conducted prior to dispatch so shipments match contract specs.",
    icon: RiAwardLine,
  },
  {
    label: "Market Corridors",
    title: "Multi-Region Reach",
    desc: "Active sourcing and distribution links connecting South Asia, Brazil, the Middle East, Europe, and emerging trade hubs.",
    icon: RiMapPinLine,
  },
];

const CAPABILITY_LIST = [
  "Garments & Textiles — T-shirts, shirts, trousers, uniforms & finished apparel",
  "Brazilian Sugar — Wholesale sourcing and international contract distribution",
  "Textile Materials — Cotton, yarn, and bulk fabrics matched to availability",
  "Agricultural Commodities — Verified multi-origin food and agro trade lots",
];

const About = () => {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      // 1. Hero Entrance
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      heroTl
        .fromTo(
          ".about-kicker",
          { x: -20, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, clearProps: "transform,opacity" }
        )
        .fromTo(
          ".about-title",
          { y: 34, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, clearProps: "transform,opacity" },
          "-=0.25"
        )
        .fromTo(
          ".about-lead",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, clearProps: "transform,opacity" },
          "-=0.35"
        )
        .fromTo(
          ".about-hero-meta",
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.25"
        );

      // 2. Subtle Parallax on Hero Background Video
      gsap.to(".about-hero-bg", {
        yPercent: 12,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: ".about-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // 3. Company Overview Reveal
      gsap.fromTo(
        ".overview-left",
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".overview-section",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".overview-right",
        { x: 30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".overview-section",
            start: "top 82%",
            once: true,
          },
        }
      );

      // 4. Mission & Vision Cards
      gsap.fromTo(
        ".mv-card",
        { y: 32, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          stagger: 0.14,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".mv-grid",
            start: "top 82%",
            once: true,
          },
        }
      );

      // 5. Core Values Stagger
      gsap.fromTo(
        ".value-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".values-grid",
            start: "top 82%",
            once: true,
          },
        }
      );

      // 6. Operating Pillars Stagger
      gsap.fromTo(
        ".pillar-card",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".pillars-grid",
            start: "top 84%",
            once: true,
          },
        }
      );

      // 7. Bottom CTA Reveal
      gsap.fromTo(
        ".about-cta",
        { y: 32, scale: 0.98, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".about-cta",
            start: "top 86%",
            once: true,
          },
        }
      );
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className="overflow-x-hidden bg-white text-slate-900">
      {/* ==================== 1. FULL-BLEED VIDEO HERO ==================== */}
      <section className="about-hero relative min-h-[68vh] lg:min-h-[76vh] flex items-center bg-[#051B4C] text-white overflow-hidden">
        {/* Background Video + Poster Fallback */}
        <div className="about-hero-bg absolute inset-0 w-full h-full">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={ABOUT_HERO_POSTER}
            className="w-full h-full object-cover object-center"
          >
            {ABOUT_HERO_VIDEOS.map((src) => (
              <source key={src} src={src} type="video/mp4" />
            ))}
          </video>
        </div>

        {/* Directional Navy Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04183D]/95 via-[#051B4C]/80 to-[#051B4C]/40"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#041436]/80 via-transparent to-[#041436]/40"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 py-20 lg:py-28">
          <div className="max-w-3xl">
            <div className="about-kicker flex items-center gap-3 mb-5">
              <span className="w-8 h-[2px] bg-[#48D9C5]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#48D9C5]">
                About BR Worldwide Trading
              </span>
            </div>

            <h1 className="about-title text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight leading-[1.08]">
              Connecting Verified Producers with{" "}
              <span className="text-[#48D9C5]">Global Markets.</span>
            </h1>

            <p className="about-lead mt-6 text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
              Built on dependable sourcing, strict quality verification, and
              disciplined international logistics, BR Worldwide Trading helps
              commercial buyers procure garments, Brazilian sugar, textile
              materials, and agricultural commodities with confidence.
            </p>

            {/* Quick Positioning Strip */}
            <div className="mt-8 pt-6 border-t border-white/15 flex flex-wrap items-center gap-x-8 gap-y-3 text-xs sm:text-sm text-slate-200">
              <div className="about-hero-meta flex items-center gap-2">
                <RiGlobalLine size={17} className="text-[#48D9C5]" />
                <span>Global Trade • Connecting Markets</span>
              </div>
              <div className="about-hero-meta flex items-center gap-2">
                <RiBuilding2Line size={17} className="text-[#48D9C5]" />
                <span>Direct B2B Wholesale &amp; Contract Supply</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. WHO WE ARE (OVERVIEW) ==================== */}
      <section className="overview-section py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Narrative */}
            <div className="overview-left lg:col-span-6 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-7 h-[2px] bg-[#1EA896]" />
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0066CC]">
                  Who We Are
                </p>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold text-[#051B4C] tracking-tight leading-tight">
                A Practical Bridge Between Origin Suppliers and International
                Buyers
              </h2>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Cross-border trade requires more than finding a low quote—it
                depends on reliable mills, accurate grading, clean export
                paperwork, and on-schedule shipping. BR Worldwide Trading
                manages those moving parts under one roof so importers and
                distributors can scale without supply-chain friction.
              </p>

              <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
                Whether coordinating wholesale Brazilian sugar contracts,
                finished uniforms and apparel runs, raw cotton and yarn lots, or
                specialized agricultural consignments, we work directly with
                vetted partners to protect specification accuracy and turnaround
                times.
              </p>

              {/* Core Focus Checklist */}
              <ul className="pt-2 space-y-3">
                {CAPABILITY_LIST.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm text-slate-700"
                  >
                    <RiCheckboxCircleLine
                      size={19}
                      className="text-[#1EA896] shrink-0 mt-0.5"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right Visual Composition */}
            <div className="overview-right lg:col-span-6 relative">
              <div className="relative rounded-3xl overflow-hidden border border-slate-200 shadow-[0_24px_55px_-20px_rgba(5,27,76,0.2)]">
                <img
                  src={OVERVIEW_IMAGE}
                  alt="Industrial textile production and global commodity supply"
                  loading="lazy"
                  className="w-full h-[380px] sm:h-[440px] object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#051B4C]/80 via-[#051B4C]/15 to-transparent" />

                {/* Bottom Overlay Identity Strip */}
                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 text-white">
                  <div className="flex items-center justify-between gap-4 flex-wrap">
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#48D9C5]">
                        End-to-End Trade Desk
                      </p>
                      <p className="mt-1 text-lg sm:text-xl font-bold">
                        Sourcing • Inspection • Global Freight
                      </p>
                    </div>
                    <div className="bg-white rounded-xl p-2 shadow-lg">
                      <img
                        src="/logo.jpeg"
                        alt="BR Worldwide Trading emblem"
                        className="h-11 w-auto object-contain mix-blend-multiply"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3. MISSION & VISION ==================== */}
      <section className="py-16 lg:py-20 bg-slate-50 border-y border-slate-200/75">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="mv-grid grid md:grid-cols-2 gap-6 lg:gap-8">
            {/* Mission Card */}
            <div className="mv-card rounded-3xl bg-white border border-slate-200/85 p-8 sm:p-10 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-13 h-13 rounded-2xl bg-[#1EA896]/12 text-[#1EA896] flex items-center justify-center mb-6">
                  <RiCompass3Line size={26} />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#1EA896] mb-2">
                  Our Mission
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-[#051B4C] tracking-tight">
                  Make International Procurement Clear &amp; Dependable
                </h3>
                <p className="mt-4 text-slate-600 text-sm sm:text-base leading-relaxed">
                  To deliver verified commodities and manufactured goods at
                  competitive wholesale terms—removing ambiguity from supplier
                  vetting, quality control, and cross-border logistics for
                  businesses worldwide.
                </p>
              </div>
              <div className="mt-8 pt-5 border-t border-slate-100 text-xs font-semibold uppercase tracking-[0.18em] text-slate-400">
                Precision Sourcing • Transparent Pricing
              </div>
            </div>

            {/* Vision Card */}
            <div className="mv-card rounded-3xl bg-[#051B4C] text-white p-8 sm:p-10 shadow-[0_20px_50px_-18px_rgba(5,27,76,0.45)] relative overflow-hidden flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#0066CC]/35 blur-[80px]"
              />
              <div className="relative">
                <div className="w-13 h-13 rounded-2xl bg-white/10 border border-white/15 text-[#48D9C5] flex items-center justify-center mb-6">
                  <RiEyeLine size={26} />
                </div>
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#48D9C5] mb-2">
                  Our Vision
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
                  A Trusted Multi-Commodity Trade Partner Across Continents
                </h3>
                <p className="mt-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                  To build enduring trade corridors connecting high-capacity
                  producing regions with growing import markets—recognized for
                  contract integrity, responsive trade desks, and reliable
                  execution.
                </p>
              </div>
              <div className="relative mt-8 pt-5 border-t border-white/15 text-xs font-semibold uppercase tracking-[0.18em] text-[#48D9C5]/80">
                Global Trade • Connecting Markets
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 4. CORE VALUES ==================== */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="max-w-2xl mb-12 lg:mb-14">
            <div className="flex items-center gap-3 mb-3">
              <span className="w-7 h-[2px] bg-[#1EA896]" />
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0066CC]">
                How We Operate
              </p>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#051B4C] tracking-tight">
              The Standards Behind Every Shipment
            </h2>
          </div>

          <div className="values-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="value-card rounded-2xl bg-slate-50 border border-slate-200/80 p-6 sm:p-7 hover:bg-white hover:border-[#1EA896]/50 hover:shadow-md transition-[background-color,border-color,box-shadow] duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#051B4C] text-[#48D9C5] flex items-center justify-center mb-5">
                    <Icon size={23} />
                  </div>
                  <h3 className="text-lg font-bold text-[#051B4C] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 5. OPERATING MODEL & TRADE TERMS ==================== */}
      <section className="py-16 lg:py-20 bg-slate-50 border-t border-slate-200/75">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#1EA896] mb-2.5">
              Commercial Readiness
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#051B4C] tracking-tight">
              Structured for International B2B Trade
            </h2>
          </div>

          <div className="pillars-grid grid md:grid-cols-3 gap-6">
            {OPERATING_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="pillar-card rounded-2xl bg-white border border-slate-200/85 p-7 shadow-xs"
                >
                  <div className="flex items-center justify-between mb-5">
                    <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0066CC]">
                      {pillar.label}
                    </span>
                    <div className="w-10 h-10 rounded-lg bg-[#0066CC]/10 text-[#0066CC] flex items-center justify-center">
                      <Icon size={20} />
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-[#051B4C] mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 6. PARTNERSHIP CTA BANNER ==================== */}
      <section className="py-16 lg:py-24 px-5 sm:px-8 lg:px-10 bg-white">
        <div className="about-cta max-w-7xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#051B4C] via-[#07286A] to-[#0B4B75] text-white px-6 py-14 sm:px-12 sm:py-16 lg:px-16 shadow-[0_24px_60px_-15px_rgba(5,27,76,0.45)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 -right-20 w-80 h-80 rounded-full bg-[#48D9C5]/20 blur-[90px]"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#48D9C5]">
                Work With BR Worldwide Trading
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Looking for a Dependable Sourcing Partner?
              </h2>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                Tell us about your target product, order volume, and destination
                port. We will share current availability and a commercial RFQ.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-sm bg-[#1EA896] hover:bg-[#189484] text-white text-sm sm:text-base font-semibold shadow-lg transition-colors duration-300 group"
              >
                <span>Request RFQ</span>
                <RiArrowRightLine
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-sm bg-white/10 hover:bg-white/20 border border-white/40 text-white text-sm sm:text-base font-semibold transition-colors duration-300 group"
              >
                <span>Explore Products</span>
                <RiArrowRightUpLine
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default About;