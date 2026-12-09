import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  RiGlobalLine,
  RiShipLine,
  RiPlaneLine,
  RiTruckLine,
  RiAnchorLine,
  RiMapPinLine,
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiShieldCheckLine,
  RiFileList3Line,
  RiTempColdLine,
  RiCheckboxCircleLine,
  RiTimeLine,
  RiBuilding2Line,
  RiBox3Line,
  RiNavigationLine,
} from "@remixicon/react";
import Footer from "../footer/footer";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Hero Background Media (Drop a local clip in public/network-video.mp4 if you prefer local hosting)
const NETWORK_HERO_POSTER =
  "https://images.pexels.com/photos/3063470/pexels-photo-3063470.jpeg?auto=compress&cs=tinysrgb&w=1920";

const NETWORK_HERO_VIDEOS = [
  "https://www.pexels.com/download/video/32243654/",
];

const REGIONS = [
  { id: "all", label: "All European & Origin Lanes" },
  { id: "italy", label: "Italy (Key Market)" },
  { id: "west-europe", label: "Western & Northern Europe" },
  { id: "south-europe", label: "Spain, France & Med" },
  { id: "east-europe", label: "Central & Eastern Europe" },
  { id: "origins", label: "Origin Hubs (Brazil & India)" },
];

// Coordinates mapped to a 1000x460 stylized maritime grid viewBox
const MAP_HUBS = [
  {
    id: "italy",
    name: "Italy (Genoa / Trieste)",
    region: "italy",
    role: "Flagship EU Sales Market",
    x: 518,
    y: 146,
    labelX: 530,
    labelY: 164,
    anchor: "start",
    featured: true,
  },
  {
    id: "west-europe",
    name: "Rotterdam / Hamburg",
    region: "west-europe",
    role: "Northern EU Gateway",
    x: 492,
    y: 108,
    labelX: 492,
    labelY: 92,
    anchor: "middle",
  },
  {
    id: "south-europe",
    name: "Valencia / Marseille",
    region: "south-europe",
    role: "Iberia & France Sales",
    x: 462,
    y: 148,
    labelX: 448,
    labelY: 152,
    anchor: "end",
  },
  {
    id: "east-europe",
    name: "Gdansk / Constanța",
    region: "east-europe",
    role: "Central & Eastern EU",
    x: 558,
    y: 118,
    labelX: 570,
    labelY: 122,
    anchor: "start",
  },
  {
    id: "brazil",
    name: "Santos / Paranaguá (Brazil)",
    region: "origins",
    role: "Commodity Origin Hub",
    x: 312,
    y: 332,
    labelX: 312,
    labelY: 356,
    anchor: "middle",
  },
  {
    id: "india",
    name: "Mundra / JNPT (India)",
    region: "origins",
    role: "Cotton & Textile Origin",
    x: 688,
    y: 238,
    labelX: 688,
    labelY: 262,
    anchor: "middle",
  },
];

const SHIPPING_LANES = [
  {
    id: "br-it",
    from: "Santos (Brazil)",
    to: "Genoa & Trieste (Italy)",
    regions: ["italy", "origins"],
    commodities: "Green Coffee (Arabica/Robusta), Brazilian Sugar, Soybeans & Beef",
    mode: "Container FCL & 40ft Reefer",
    d: "M 312 332 Q 402 218 518 146",
  },
  {
    id: "in-it",
    from: "Mundra / JNPT (India)",
    to: "Genoa, Naples & Milan (Italy)",
    regions: ["italy", "origins"],
    commodities: "Indian Cotton Bales, Combed Yarn, Fabrics & Garments",
    mode: "Suez Direct FCL + Inland Rail",
    d: "M 688 238 Q 612 174 518 146",
  },
  {
    id: "br-nw-eu",
    from: "Santos / Paranaguá (Brazil)",
    to: "Rotterdam, Antwerp & Hamburg",
    regions: ["west-europe", "origins"],
    commodities: "Soybeans, Yellow Corn, Coffee, Sugar & Frozen Poultry",
    mode: "Bulk Vessel, FCL & Reefer",
    d: "M 312 332 Q 368 182 492 108",
  },
  {
    id: "in-nw-eu",
    from: "Mundra / Tuticorin (India)",
    to: "Rotterdam, Hamburg & Antwerp",
    regions: ["west-europe", "origins"],
    commodities: "Indian Cotton Yarn, Greige Fabrics, Uniforms & Apparel",
    mode: "Weekly 20ft / 40ft HC FCL",
    d: "M 688 238 Q 590 132 492 108",
  },
  {
    id: "br-iberia",
    from: "Brazil Origin Ports",
    to: "Valencia, Barcelona & Marseille",
    regions: ["south-europe", "origins"],
    commodities: "Coffee, Brazilian Sugar, Feed Corn & Frozen Protein",
    mode: "Direct Med Container Service",
    d: "M 312 332 Q 365 224 462 148",
  },
  {
    id: "in-cee",
    from: "India & Med Feeders",
    to: "Gdansk, Koper & Constanța (CEE)",
    regions: ["east-europe", "origins"],
    commodities: "Cotton Textiles, Apparel, Refined Sugar & Agro Lots",
    mode: "Feeder Vessel & EU Intermodal",
    d: "M 688 238 Q 638 148 558 118",
  },
];

const EUROPEAN_COUNTRIES = [
  "Italy",
  "Germany",
  "Netherlands",
  "Belgium",
  "France",
  "Spain",
  "Portugal",
  "Poland",
  "Austria",
  "Switzerland",
  "Greece",
  "Romania",
  "Czechia",
  "United Kingdom",
];

const REGIONAL_HUBS = [
  {
    id: "italy",
    region: "Italy — Core Sales Market",
    role: "Flagship EU Destination",
    ports: "Genoa • Trieste • La Spezia • Naples",
    commodities: [
      "Green Arabica & Robusta Coffee for Italian Roasters",
      "Indian Cotton Yarns, Fabrics & Garment Sourcing",
      "Brazilian Sugar & Food-Processing Commodities",
      "Inland Distribution to Milan, Turin, Veneto & Bologna",
    ],
    summary:
      "One of our most active European sales corridors—serving Italian textile buyers, coffee roasters, and wholesale food distributors through major Tyrrhenian and Adriatic gateways.",
  },
  {
    id: "west-europe",
    region: "Western & Northern Europe",
    role: "Primary EU Import Gateways",
    ports: "Rotterdam • Antwerp • Hamburg • Felixstowe",
    commodities: [
      "Bulk & Containerized Soybeans and Yellow Corn",
      "Wholesale Coffee, Sugar & Verified Agro Lots",
      "Combed Indian Cotton, Workwear & Retail Apparel",
      "Inland Barge & Rail Reach into Germany, Benelux & Austria",
    ],
    summary:
      "High-volume entry points serving industrial food processors, grain merchants, and apparel importers across the Netherlands, Germany, Belgium, and neighboring markets.",
  },
  {
    id: "south-europe",
    region: "Spain, France & Mediterranean",
    role: "Southern Europe Sales",
    ports: "Valencia • Barcelona • Marseille • Piraeus",
    commodities: [
      "Brazilian Sugar & Coffee Wholesale Distribution",
      "Cotton Textiles & Finished Garments from India",
      "Feed Maize & Crushing Soybeans",
      "Temperature-Controlled Beef & Poultry (-18°C)",
    ],
    summary:
      "Fast Mediterranean maritime access supporting commercial wholesalers, fashion supply chains, and regional importers across Spain, France, Portugal, and Greece.",
  },
  {
    id: "east-europe",
    region: "Central & Eastern Europe",
    role: "Expanding EU Corridors",
    ports: "Gdansk • Koper • Constanța • Varna",
    commodities: [
      "Indian Cotton Bales, Spinning Yarns & Fabrics",
      "Uniforms, T-Shirts & Wholesale Garment Lots",
      "Refined Sugar & Bulk Agricultural Commodities",
      "Intermodal Rail & Road Delivery Across CEE",
    ],
    summary:
      "Growing B2B distribution across Poland, Czechia, Romania, and Adriatic-linked markets backed by consolidated ocean-plus-rail delivery options.",
  },
  {
    id: "origins",
    region: "Brazil & India — Origin Supply",
    role: "Direct Producer Network",
    ports: "Santos • Paranaguá • Mundra • JNPT • Tuticorin",
    commodities: [
      "Brazil: Coffee, Sugar, Soybeans, Corn, Beef & Poultry",
      "India: Extensive Cotton Producers, Ginners & Textile Mills",
      "Global Energy Desk: Crude Oil Allocations (KYC Verified)",
      "Pre-Shipment SGS / Intertek Inspection at Loading Ports",
    ],
    summary:
      "Our dual sourcing backbone connects European buyers directly with vetted mills, cooperatives, and export plants—cutting out unnecessary brokerage layers.",
  },
];

const FREIGHT_MODES = [
  {
    icon: RiShipLine,
    title: "Ocean FCL & Bulk to EU Ports",
    subtitle: "Direct Mediterranean & North Sea",
    desc: "Regular 20ft/40ft container sailings into Genoa, Trieste, Rotterdam, Hamburg, and Valencia, plus bulk vessels for grain and sugar.",
  },
  {
    icon: RiTruckLine,
    title: "European Rail & Road Delivery",
    subtitle: "Port-to-Warehouse EU Logistics",
    desc: "Coordinated intermodal onward haulage from Italian and North Sea terminals directly to inland warehouses across Europe.",
  },
  {
    icon: RiTempColdLine,
    title: "Cold-Chain Reefers (-18°C)",
    subtitle: "Frozen Beef & Poultry",
    desc: "40ft High-Cube reefer containers with continuous temperature logs for export-licensed protein shipments into eligible EU ports.",
  },
  {
    icon: RiPlaneLine,
    title: "Air Freight & Buyer Samples",
    subtitle: "Fast Commercial Turnaround",
    desc: "Express air dispatch for pre-order coffee samples, Indian cotton swatches, lab dips, and urgent apparel restocks into Europe.",
  },
];

const COMPLIANCE_STANDARDS = [
  {
    icon: RiShieldCheckLine,
    title: "EU Entry & Inspection Alignment",
    desc: "Pre-shipment SGS or Intertek weight, grade, and quality checks coordinated at origin to support smooth European port clearance.",
  },
  {
    icon: RiFileList3Line,
    title: "Complete Export Paperwork",
    desc: "Commercial invoices, Bills of Lading, Certificates of Origin, phytosanitary reports, HVI cotton specs, and health certificates.",
  },
  {
    icon: RiTimeLine,
    title: "Transparent Vessel Tracking",
    desc: "Clear milestone updates from mill loading and customs release through Suez/Atlantic transit to European port discharge.",
  },
  {
    icon: RiAnchorLine,
    title: "Flexible Commercial Terms",
    desc: "Quotations structured around CIF EU Port, FOB Origin, CFR, or delivered options aligned with your European freight forwarder.",
  },
];

const GlobalNetwork = () => {
  const [activeRegion, setActiveRegion] = useState("all");
  const pageRef = useRef(null);
  const mapRef = useRef(null);

  const visibleLanes =
    activeRegion === "all"
      ? SHIPPING_LANES
      : SHIPPING_LANES.filter((lane) => lane.regions.includes(activeRegion));

  const visibleHubs =
    activeRegion === "all"
      ? REGIONAL_HUBS
      : REGIONAL_HUBS.filter((hub) => hub.id === activeRegion);

  useGSAP(
    () => {
      // 1. Hero Entrance
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      heroTl
        .fromTo(
          ".net-kicker",
          { x: -20, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, clearProps: "transform,opacity" }
        )
        .fromTo(
          ".net-title",
          { y: 34, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, clearProps: "transform,opacity" },
          "-=0.25"
        )
        .fromTo(
          ".net-lead",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, clearProps: "transform,opacity" },
          "-=0.35"
        )
        .fromTo(
          ".net-hero-pill",
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.08,
            clearProps: "transform,opacity",
          },
          "-=0.25"
        );

      // 2. Hero Background Video Parallax
      gsap.to(".net-hero-bg", {
        yPercent: 12,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: ".net-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // 3. European Markets Strip Reveal
      gsap.fromTo(
        ".eu-country-chip",
        { y: 14, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.4,
          stagger: 0.04,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".eu-markets-strip",
            start: "top 88%",
            once: true,
          },
        }
      );

      // 4. Map Container Reveal
      gsap.fromTo(
        ".map-panel",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".map-panel",
            start: "top 84%",
            once: true,
          },
        }
      );

      // 5. Freight Modes Stagger
      gsap.fromTo(
        ".freight-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".freight-grid",
            start: "top 82%",
            once: true,
          },
        }
      );

      // 6. Compliance Cards Stagger
      gsap.fromTo(
        ".compliance-card",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".compliance-grid",
            start: "top 84%",
            once: true,
          },
        }
      );

      // 7. CTA Banner Reveal
      gsap.fromTo(
        ".net-cta",
        { y: 32, scale: 0.98, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".net-cta",
            start: "top 86%",
            once: true,
          },
        }
      );
    },
    { scope: pageRef }
  );

  // Animate active trade route arcs & filtered hub cards on region switch
  useGSAP(
    () => {
      gsap.fromTo(
        ".active-route-arc",
        { strokeDashoffset: 520, opacity: 0.2 },
        {
          strokeDashoffset: 0,
          opacity: 1,
          duration: 1.05,
          stagger: 0.09,
          ease: "power2.out",
        }
      );

      gsap.fromTo(
        ".hub-card",
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    },
    { scope: mapRef, dependencies: [activeRegion] }
  );

  return (
    <div ref={pageRef} className="overflow-x-hidden bg-white text-slate-900">
      {/* ==================== 1. FULL-BLEED VIDEO HERO ==================== */}
      <section className="net-hero relative min-h-[66vh] lg:min-h-[74vh] flex items-center bg-[#051B4C] text-white overflow-hidden">
        <div className="net-hero-bg absolute inset-0 w-full h-full">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={NETWORK_HERO_POSTER}
            className="w-full h-full object-cover object-center"
          >
            {NETWORK_HERO_VIDEOS.map((src) => (
              <source key={src} src={src} type="video/mp4" />
            ))}
          </video>
        </div>

        {/* Directional Navy Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04183D]/95 via-[#051B4C]/84 to-[#051B4C]/45"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#041436]/85 via-transparent to-[#041436]/40"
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
            <div className="net-kicker flex items-center gap-3 mb-5">
              <span className="w-8 h-[2px] bg-[#48D9C5]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#48D9C5]">
                European Sales &amp; Global Supply Network
              </span>
            </div>

            <h1 className="net-title text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight leading-[1.08]">
              Supplying Italy &amp;{" "}
              <span className="text-[#48D9C5]">Markets Across Europe.</span>
            </h1>

            <p className="net-lead mt-6 text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
              We sell and distribute directly across most of Europe—including
              Italy, Germany, the Netherlands, France, Spain, Belgium, and
              Central Europe—backed by direct commodity sourcing from Brazil and
              our producer network in India.
            </p>

            {/* Key Corridor Pills */}
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { icon: RiMapPinLine, text: "Italy & Pan-European Sales" },
                { icon: RiAnchorLine, text: "Genoa • Trieste • Rotterdam • Hamburg" },
                { icon: RiGlobalLine, text: "Direct Brazil & India Origins" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="net-hero-pill inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-xs text-xs sm:text-sm font-medium text-slate-100"
                >
                  <Icon size={16} className="text-[#48D9C5]" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. EUROPEAN SALES FOOTPRINT STRIP ==================== */}
      <section className="eu-markets-strip bg-slate-50 border-b border-slate-200/80 py-10">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="shrink-0">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#1EA896]">
                Active Sales Footprint
              </p>
              <h2 className="mt-1 text-xl sm:text-2xl font-bold text-[#051B4C]">
                Serving Commercial Buyers Across Europe
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {EUROPEAN_COUNTRIES.map((country) => {
                const isItaly = country === "Italy";
                return (
                  <span
                    key={country}
                    className={`eu-country-chip px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-semibold border ${
                      isItaly
                        ? "bg-[#051B4C] border-[#051B4C] text-[#48D9C5] shadow-xs"
                        : "bg-white border-slate-200 text-slate-700"
                    }`}
                  >
                    {isItaly ? "★ Italy (Key Market)" : country}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3. INTERACTIVE EUROPE & ORIGIN MAP ==================== */}
      <section ref={mapRef} className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          {/* Header + Region Filter Tabs */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-7 h-[2px] bg-[#1EA896]" />
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0066CC]">
                  Interactive Route Explorer
                </p>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#051B4C] tracking-tight">
                Direct Supply Lanes Into Italy &amp; Europe
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base">
                Filter by European destination region or sourcing origin to
                explore active ports, shipping lanes, and core commodities.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter trade corridors by European market or origin"
              className="flex flex-wrap gap-2"
            >
              {REGIONS.map((reg) => {
                const isActive = activeRegion === reg.id;
                return (
                  <button
                    key={reg.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveRegion(reg.id)}
                    className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#051B4C] text-white shadow-sm"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {reg.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive SVG Corridor Board */}
          <div className="map-panel rounded-3xl bg-[#041538] border border-[#0B2D6E] overflow-hidden shadow-[0_24px_60px_-20px_rgba(5,27,76,0.45)] mb-12">
            {/* Top Status Bar */}
            <div className="px-6 py-4 border-b border-white/10 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-300">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#48D9C5] animate-pulse" />
                <span className="uppercase tracking-[0.2em] font-semibold text-white">
                  Europe Sales &amp; Maritime Supply Grid
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#48D9C5]" />
                  <span>EU Destination / Origin Hub</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-5 h-[2px] bg-[#38BDF8]" />
                  <span>Direct Export Corridor</span>
                </span>
              </div>
            </div>

            {/* Stylized SVG Global Grid + Trade Arcs */}
            <div className="relative p-4 sm:p-6 lg:p-8">
              <svg
                viewBox="0 0 1000 460"
                className="w-full h-auto max-h-[440px]"
                role="img"
                aria-label="Interactive map of BR Worldwide Trading shipping corridors into Italy and Europe"
              >
                <defs>
                  <linearGradient id="laneGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#48D9C5" />
                    <stop offset="50%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#60A5FA" />
                  </linearGradient>
                  <radialGradient id="euFocusGlow" cx="51%" cy="28%" r="28%">
                    <stop offset="0%" stopColor="#1EA896" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#041538" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Ambient Europe Focus Glow */}
                <rect width="1000" height="460" fill="url(#euFocusGlow)" />

                {/* Latitude & Longitude Reference Grid */}
                {[90, 180, 270, 360].map((y) => (
                  <line
                    key={`lat-${y}`}
                    x1="20"
                    y1={y}
                    x2="980"
                    y2={y}
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="4 6"
                  />
                ))}
                {[160, 320, 480, 640, 800].map((x) => (
                  <line
                    key={`lon-${x}`}
                    x1={x}
                    y1="20"
                    x2={x}
                    y2="440"
                    stroke="rgba(255,255,255,0.06)"
                    strokeDasharray="4 6"
                  />
                ))}

                {/* Abstracted Continental Silhouettes (Europe subtly highlighted) */}
                <g fill="rgba(148, 163, 184, 0.14)" stroke="rgba(148, 163, 184, 0.2)" strokeWidth="1">
                  {/* North America */}
                  <path d="M90 75 L230 62 L278 125 L235 198 L168 205 L120 158 Z" />
                  {/* South America */}
                  <path d="M242 238 L315 245 L348 310 L306 410 L262 396 L248 312 Z" />
                  {/* Europe — Highlighted Primary Sales Zone */}
                  <path
                    d="M446 78 L568 72 L584 138 L528 162 L498 156 L450 154 Z"
                    fill="rgba(72, 217, 197, 0.18)"
                    stroke="rgba(72, 217, 197, 0.45)"
                  />
                  {/* Africa */}
                  <path d="M454 176 L562 178 L608 242 L575 372 L516 378 L468 265 Z" />
                  {/* Middle East & Asia */}
                  <path d="M578 148 L758 108 L866 168 L834 265 L736 276 L678 268 L612 235 Z" />
                  {/* Australia / Oceania */}
                  <path d="M784 330 L884 328 L902 390 L806 398 Z" />
                </g>

                {/* Base Dimmed Routes */}
                {SHIPPING_LANES.map((lane) => (
                  <path
                    key={`bg-${lane.id}`}
                    d={lane.d}
                    fill="none"
                    stroke="rgba(148,163,184,0.18)"
                    strokeWidth="1.5"
                    strokeDasharray="5 5"
                  />
                ))}

                {/* Active Highlighted Routes */}
                {visibleLanes.map((lane) => (
                  <path
                    key={`active-${lane.id}`}
                    d={lane.d}
                    fill="none"
                    stroke="url(#laneGlow)"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                    strokeDasharray="520"
                    className="active-route-arc"
                  />
                ))}

                {/* Hub Nodes & Non-Overlapping Labels */}
                {MAP_HUBS.map((hub) => {
                  const isHighlighted =
                    activeRegion === "all" || hub.region === activeRegion;
                  return (
                    <g
                      key={hub.id}
                      onClick={() =>
                        setActiveRegion(
                          activeRegion === hub.region ? "all" : hub.region
                        )
                      }
                      className="cursor-pointer"
                    >
                      {isHighlighted && (
                        <circle
                          cx={hub.x}
                          cy={hub.y}
                          r={hub.featured ? "16" : "12"}
                          fill="#48D9C5"
                          opacity={hub.featured ? "0.28" : "0.18"}
                        />
                      )}
                      <circle
                        cx={hub.x}
                        cy={hub.y}
                        r={hub.featured ? 7.5 : isHighlighted ? 6 : 4.5}
                        fill={isHighlighted ? "#48D9C5" : "#64748B"}
                        stroke="#041538"
                        strokeWidth="2"
                      />
                      <text
                        x={hub.labelX}
                        y={hub.labelY}
                        textAnchor={hub.anchor}
                        fill={
                          hub.featured && isHighlighted
                            ? "#48D9C5"
                            : isHighlighted
                            ? "#FFFFFF"
                            : "#94A3B8"
                        }
                        fontSize={hub.featured ? "12" : "11"}
                        fontWeight={isHighlighted ? "700" : "500"}
                      >
                        {hub.name}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Active Shipping Lanes Strip inside the Map Card */}
              <div className="mt-6 pt-6 border-t border-white/10 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {visibleLanes.map((lane) => (
                  <div
                    key={lane.id}
                    className="rounded-xl bg-white/[0.05] border border-white/10 p-4 hover:border-[#48D9C5]/45 transition-colors"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-[#48D9C5] font-semibold mb-1.5">
                      <span className="inline-flex items-center gap-1.5">
                        <RiNavigationLine size={14} />
                        <span>{lane.mode}</span>
                      </span>
                    </div>
                    <p className="text-sm font-bold text-white">
                      {lane.from} → {lane.to}
                    </p>
                    <p className="mt-1 text-xs text-slate-300 leading-relaxed">
                      {lane.commodities}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Regional Hub Detail Cards */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {visibleHubs.map((hub) => {
              const isItalyCard = hub.id === "italy";
              return (
                <article
                  key={hub.id}
                  className={`hub-card rounded-2xl border p-6 sm:p-7 flex flex-col justify-between transition-[background-color,border-color,box-shadow] duration-300 ${
                    isItalyCard
                      ? "bg-[#051B4C] text-white border-[#051B4C] shadow-[0_20px_45px_-18px_rgba(5,27,76,0.45)]"
                      : "bg-slate-50 border-slate-200/90 hover:bg-white hover:border-[#1EA896]/50 hover:shadow-md"
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <span
                        className={`px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider ${
                          isItalyCard
                            ? "bg-[#1EA896] text-white"
                            : "bg-[#051B4C] text-[#48D9C5]"
                        }`}
                      >
                        {hub.role}
                      </span>
                      <RiMapPinLine
                        size={19}
                        className={
                          isItalyCard
                            ? "text-[#48D9C5] shrink-0"
                            : "text-[#1EA896] shrink-0"
                        }
                      />
                    </div>

                    <h3
                      className={`text-2xl font-bold tracking-tight ${
                        isItalyCard ? "text-white" : "text-[#051B4C]"
                      }`}
                    >
                      {hub.region}
                    </h3>

                    <p
                      className={`mt-1.5 text-xs font-semibold flex items-center gap-1.5 ${
                        isItalyCard ? "text-[#48D9C5]" : "text-[#0066CC]"
                      }`}
                    >
                      <RiAnchorLine size={14} className="shrink-0" />
                      <span>{hub.ports}</span>
                    </p>

                    <p
                      className={`mt-3 text-sm leading-relaxed ${
                        isItalyCard ? "text-slate-300" : "text-slate-600"
                      }`}
                    >
                      {hub.summary}
                    </p>

                    <ul
                      className={`mt-5 pt-4 border-t space-y-2 ${
                        isItalyCard ? "border-white/15" : "border-slate-200/75"
                      }`}
                    >
                      {hub.commodities.map((item) => (
                        <li
                          key={item}
                          className={`flex items-start gap-2 text-xs sm:text-sm ${
                            isItalyCard ? "text-slate-200" : "text-slate-700"
                          }`}
                        >
                          <RiCheckboxCircleLine
                            size={16}
                            className={`shrink-0 mt-0.5 ${
                              isItalyCard ? "text-[#48D9C5]" : "text-[#1EA896]"
                            }`}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className={`mt-6 pt-4 border-t ${
                      isItalyCard ? "border-white/15" : "border-slate-200/70"
                    }`}
                  >
                    <Link
                      to={`/contact?region=${encodeURIComponent(hub.region)}`}
                      className={`inline-flex items-center gap-1.5 text-sm font-semibold transition-colors group ${
                        isItalyCard
                          ? "text-[#48D9C5] hover:text-white"
                          : "text-[#051B4C] hover:text-[#1EA896]"
                      }`}
                    >
                      <span>Inquire for {hub.id === "italy" ? "Italy" : hub.region}</span>
                      <RiArrowRightUpLine
                        size={17}
                        className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 4. MULTI-MODAL FREIGHT CAPABILITIES ==================== */}
      <section className="py-16 lg:py-24 bg-slate-50 border-y border-slate-200/75">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-7 h-[2px] bg-[#1EA896]" />
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0066CC]">
                  European Logistics Infrastructure
                </p>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#051B4C] tracking-tight">
                Maritime &amp; Inland Delivery Built for Europe
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Transit schedules and port discharge windows vary by carrier line,
              commodity class, and European customs procedures.
            </p>
          </div>

          <div className="freight-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FREIGHT_MODES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="freight-card rounded-2xl bg-white border border-slate-200/85 p-6 sm:p-7 shadow-xs hover:border-[#1EA896]/50 hover:shadow-md transition-[border-color,box-shadow] duration-300"
                >
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#051B4C] to-[#0066CC] text-white flex items-center justify-center mb-5 shadow-sm">
                    <Icon size={23} />
                  </div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1EA896] mb-1">
                    {item.subtitle}
                  </p>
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

      {/* ==================== 5. EU COMPLIANCE & PORT SUPPORT ==================== */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Intro */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-7 h-[2px] bg-[#1EA896]" />
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0066CC]">
                  European Trade Readiness
                </p>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#051B4C] tracking-tight leading-tight">
                Documentation Aligned With EU Import Standards
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Selling agricultural commodities, frozen protein, and Indian
                cotton into Italy and wider European markets requires accurate
                documentation from the start. Our trade desk coordinates
                inspections, origin certificates, and shipping paperwork before
                vessel arrival.
              </p>

              <div className="pt-2 flex flex-wrap gap-2.5">
                {["CIF EU Port", "FOB Origin", "CFR", "EUR / USD Terms", "SGS / Intertek"].map(
                  (term) => (
                    <span
                      key={term}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg bg-slate-100 text-[#051B4C] text-xs font-semibold"
                    >
                      <RiBox3Line size={14} className="text-[#1EA896]" />
                      <span>{term}</span>
                    </span>
                  )
                )}
              </div>
            </div>

            {/* Right Compliance Cards */}
            <div className="compliance-grid lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {COMPLIANCE_STANDARDS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="compliance-card rounded-2xl bg-slate-50 border border-slate-200/80 p-6 hover:bg-white hover:border-[#1EA896]/45 transition-[background-color,border-color] duration-300"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#051B4C] text-[#48D9C5] flex items-center justify-center mb-4">
                      <Icon size={21} />
                    </div>
                    <h3 className="text-base font-bold text-[#051B4C] mb-2">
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
        </div>
      </section>

      {/* ==================== 6. EUROPEAN BUYER CTA ==================== */}
      <section className="py-16 lg:py-24 px-5 sm:px-8 lg:px-10 bg-slate-50 border-t border-slate-200/75">
        <div className="net-cta max-w-7xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#051B4C] via-[#07286A] to-[#0B4B75] text-white px-6 py-14 sm:px-12 sm:py-16 lg:px-16 shadow-[0_24px_60px_-15px_rgba(5,27,76,0.45)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#48D9C5]/20 blur-[90px]"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#48D9C5]">
                Importing Into Italy or Europe?
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Request a Tailored European Delivery Quote
              </h2>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                Share your destination port—whether Genoa, Trieste, Rotterdam,
                Hamburg, Valencia, or another European hub—along with your
                target commodity and volume for a direct commercial offer.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/contact?region=Italy%20%2F%20Europe"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-sm bg-[#1EA896] hover:bg-[#189484] text-white text-sm sm:text-base font-semibold shadow-lg transition-colors duration-300 group"
              >
                <span>Request EU Quote</span>
                <RiArrowRightLine
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link
                to="/products"
                className="inline-flex items-center gap-2 px-7 py-4 rounded-sm bg-white/10 hover:bg-white/20 border border-white/40 text-white text-sm sm:text-base font-semibold transition-colors duration-300"
              >
                <RiBuilding2Line size={18} />
                <span>Browse Products</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default GlobalNetwork;