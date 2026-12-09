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

// Hero Background Media (Drop a local clip in public/network-video.mp4 to override)
const NETWORK_HERO_POSTER =
  "https://images.pexels.com/photos/3063470/pexels-photo-3063470.jpeg?auto=compress&cs=tinysrgb&w=1920";

const NETWORK_HERO_VIDEOS = [
  'https://www.pexels.com/download/video/32243654/'
];

const REGIONS = [
  { id: "all", label: "All Regions" },
  { id: "south-america", label: "South America" },
  { id: "india", label: "India & South Asia" },
  { id: "mea", label: "Middle East & Africa" },
  { id: "europe", label: "Europe" },
  { id: "apac", label: "Asia-Pacific" },
];

// Coordinates mapped to a 1000x460 stylized maritime grid viewBox
const MAP_HUBS = [
  {
    id: "santos",
    name: "Santos / Paranaguá",
    region: "south-america",
    role: "Primary Origin Hub",
    x: 318,
    y: 332,
  },
  {
    id: "rotterdam",
    name: "Rotterdam / Antwerp",
    region: "europe",
    role: "European Gateway",
    x: 492,
    y: 128,
  },
  {
    id: "jebel-ali",
    name: "Dubai (Jebel Ali)",
    region: "mea",
    role: "MEA Trade Hub",
    x: 618,
    y: 218,
  },
  {
    id: "mundra",
    name: "Mundra / JNPT (India)",
    region: "india",
    role: "Cotton & Textile Origin",
    x: 682,
    y: 238,
  },
  {
    id: "durban",
    name: "Mombasa / Durban",
    region: "mea",
    role: "Africa Corridor",
    x: 562,
    y: 356,
  },
  {
    id: "singapore",
    name: "Singapore / Shanghai",
    region: "apac",
    role: "Asia-Pacific Hub",
    x: 785,
    y: 278,
  },
];

const SHIPPING_LANES = [
  {
    id: "br-eu",
    from: "Santos (Brazil)",
    to: "Rotterdam (EU)",
    regions: ["south-america", "europe"],
    commodities: "Coffee, Soybeans, Brazilian Sugar",
    mode: "Container FCL & Bulk Vessel",
    d: "M 318 332 Q 372 190 492 128",
  },
  {
    id: "br-mea",
    from: "Paranaguá (Brazil)",
    to: "Dubai — Jebel Ali (UAE)",
    regions: ["south-america", "mea"],
    commodities: "Brazilian Sugar, Beef & Poultry (Reefer), Corn",
    mode: "40ft Reefer & Bulk Carrier",
    d: "M 318 332 Q 478 242 618 218",
  },
  {
    id: "in-eu",
    from: "Mundra / JNPT (India)",
    to: "Rotterdam / Antwerp (EU)",
    regions: ["india", "europe"],
    commodities: "Indian Cotton Bales, Yarn, Fabrics & Garments",
    mode: "20ft / 40ft HC FCL",
    d: "M 682 238 Q 582 146 492 128",
  },
  {
    id: "in-mea",
    from: "Mundra / Tuticorin (India)",
    to: "Dubai & East Africa",
    regions: ["india", "mea"],
    commodities: "Textiles, Cotton Yarn, Garments & Agro",
    mode: "Short-Sea FCL & LCL",
    d: "M 682 238 Q 652 212 618 218",
  },
  {
    id: "in-apac",
    from: "JNPT / Tuticorin (India)",
    to: "Singapore & Far East",
    regions: ["india", "apac"],
    commodities: "Raw Cotton, Combed Yarn & Textiles",
    mode: "Weekly Container Sailings",
    d: "M 682 238 Q 738 244 785 278",
  },
  {
    id: "mea-af",
    from: "Middle East Terminals",
    to: "Durban & Global Refineries",
    regions: ["mea", "south-america"],
    commodities: "Crude Oil Allocations & Consolidated Agro",
    mode: "Marine Tanker & Feeder Vessel",
    d: "M 618 218 Q 610 295 562 356",
  },
];

const REGIONAL_HUBS = [
  {
    id: "south-america",
    region: "South America",
    role: "Major Export Origin",
    ports: "Santos • Paranaguá • Itajaí",
    commodities: [
      "Brazilian Sugar (ICUMSA 45 / VHP)",
      "Arabica & Robusta Coffee",
      "Soybeans & Yellow Corn",
      "Export-Licensed Beef & Poultry",
    ],
    summary:
      "Core agricultural and protein sourcing corridor with direct mill, cooperative, and cold-chain export terminal connections.",
  },
  {
    id: "india",
    region: "India & South Asia",
    role: "Producer & Textile Origin",
    ports: "Mundra • Nhava Sheva (JNPT) • Tuticorin",
    commodities: [
      "Indian Raw Cotton Bales (Shankar-6, MCU-5)",
      "Carded & Combed Cotton Yarns",
      "Greige & Finished Fabrics",
      "T-Shirts, Uniforms & Apparel Runs",
    ],
    summary:
      "Backed by an extensive base of Indian cotton producers, ginners, spinning mills, and cut-and-sew export units.",
  },
  {
    id: "mea",
    region: "Middle East & Africa",
    role: "Distribution & Energy Hub",
    ports: "Jebel Ali (UAE) • Jeddah • Mombasa • Durban",
    commodities: [
      "Wholesale Sugar & Grain Imports",
      "Halal Beef & Poultry Cold Chain",
      "Crude Oil & Petroleum Allocations",
      "Apparel & Uniform Distribution",
    ],
    summary:
      "Strategic re-export and commercial import gateway supporting high-frequency container, reefer, and tanker movements.",
  },
  {
    id: "europe",
    region: "Europe",
    role: "Destination & Compliance Market",
    ports: "Rotterdam • Antwerp • Hamburg",
    commodities: [
      "Green Coffee & Specialty Lots",
      "Feed & Crushing Soybeans",
      "Cotton Yarns & Finished Apparel",
      "Certified Agro Commodities",
    ],
    summary:
      "Structured around strict EU phytosanitary, traceability, and third-party inspection documentation standards.",
  },
  {
    id: "apac",
    region: "Asia-Pacific",
    role: "Manufacturing & Maritime Corridor",
    ports: "Singapore • Shanghai • Port Klang",
    commodities: [
      "Indian Cotton & Spinning Inputs",
      "Bulk Soybeans & Yellow Maize",
      "Frozen Protein Consignments",
      "Transshipment Consolidation",
    ],
    summary:
      "Connects high-volume Asian textile mills, feed processors, and transshipment terminals with origin suppliers.",
  },
];

const FREIGHT_MODES = [
  {
    icon: RiShipLine,
    title: "Ocean FCL, LCL & Breakbulk",
    subtitle: "Dry Cargo & Bulk Vessels",
    desc: "20ft/40ft containers for cotton, garments, and bagged coffee, plus chartered bulk holds for sugar, soybeans, and corn.",
  },
  {
    icon: RiTempColdLine,
    title: "Cold-Chain Reefers (-18°C)",
    subtitle: "Temperature-Controlled Cargo",
    desc: "40ft High-Cube reefer logistics with continuous temperature monitoring for frozen beef and poultry shipments.",
  },
  {
    icon: RiAnchorLine,
    title: "Marine Tanker Logistics",
    subtitle: "Energy & Crude Oil",
    desc: "FOB terminal loading and CIF discharge coordination for qualified crude oil allocations under strict KYC compliance.",
  },
  {
    icon: RiPlaneLine,
    title: "Air Freight & Samples",
    subtitle: "Priority & Pre-Production",
    desc: "Expedited air dispatch for urgent garment lots, textile swatches, and pre-contract quality verification samples.",
  },
];

const COMPLIANCE_STANDARDS = [
  {
    icon: RiShieldCheckLine,
    title: "SGS / Intertek Inspections",
    desc: "Independent quantity, weight, moisture, and grade inspections arranged at port of loading prior to sealing.",
  },
  {
    icon: RiFileList3Line,
    title: "Clean Export Documentation",
    desc: "Bills of Lading, Certificates of Origin, Phytosanitary, Veterinary, Halal, and HVI cotton reports managed accurately.",
  },
  {
    icon: RiTimeLine,
    title: "Milestone Visibility",
    desc: "Proactive updates across production readiness, container stuffing, customs clearance, vessel ETD/ETA, and discharge.",
  },
  {
    icon: RiTruckLine,
    title: "Flexible Incoterms",
    desc: "Structured commercial support across FOB, CIF, CFR, and Ex-Works depending on your freight forwarder preferences.",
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

      // 3. Map Container Reveal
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

      // 4. Freight Modes Stagger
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

      // 5. Compliance Cards Stagger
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

      // 6. CTA Banner Reveal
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
        { strokeDashoffset: 480, opacity: 0.2 },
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
                Global Network &amp; Logistics
              </span>
            </div>

            <h1 className="net-title text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight leading-[1.08]">
              Connecting Origin Hubs to{" "}
              <span className="text-[#48D9C5]">Global Ports.</span>
            </h1>

            <p className="net-lead mt-6 text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
              From South American commodity ports and Indian cotton clusters to
              key gateways across the Middle East, Europe, Africa, and
              Asia-Pacific—our trade corridors are structured for dependable
              cross-border execution.
            </p>

            {/* Key Corridor Pills */}
            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { icon: RiAnchorLine, text: "Brazil & India Origin Ports" },
                { icon: RiShipLine, text: "FCL, Bulk, Reefer & Tanker" },
                { icon: RiGlobalLine, text: "5 Core Trade Regions" },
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

      {/* ==================== 2. INTERACTIVE TRADE CORRIDORS MAP ==================== */}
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
                Active Trade Corridors &amp; Maritime Links
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base">
                Select a region below to highlight its sourcing hubs, primary
                export ports, and active commodity lanes.
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter global trade corridors by region"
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
                  BR Worldwide Maritime &amp; Supply Grid
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-5">
                <span className="inline-flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#48D9C5]" />
                  <span>Active Origin / Gateway Hub</span>
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-5 h-[2px] bg-[#38BDF8]" />
                  <span>Export Shipping Lane</span>
                </span>
              </div>
            </div>

            {/* Stylized SVG Global Grid + Trade Arcs */}
            <div className="relative p-4 sm:p-6 lg:p-8">
              <svg
                viewBox="0 0 1000 460"
                className="w-full h-auto max-h-[440px]"
                role="img"
                aria-label="Interactive map of BR Worldwide Trading global shipping corridors"
              >
                <defs>
                  <linearGradient id="laneGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#48D9C5" />
                    <stop offset="50%" stopColor="#38BDF8" />
                    <stop offset="100%" stopColor="#60A5FA" />
                  </linearGradient>
                  <radialGradient id="oceanGlow" cx="55%" cy="48%" r="55%">
                    <stop offset="0%" stopColor="#0D3B8E" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="#041538" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Ambient Ocean Glow */}
                <rect width="1000" height="460" fill="url(#oceanGlow)" />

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

                {/* Abstracted Continental Silhouettes for Geographic Context */}
                <g fill="rgba(148, 163, 184, 0.14)" stroke="rgba(148, 163, 184, 0.2)" strokeWidth="1">
                  {/* North America */}
                  <path d="M90 75 L230 62 L278 125 L235 198 L168 205 L120 158 Z" />
                  {/* South America */}
                  <path d="M242 238 L315 245 L348 310 L306 410 L262 396 L248 312 Z" />
                  {/* Europe */}
                  <path d="M448 82 L556 76 L572 135 L510 156 L454 142 Z" />
                  {/* Africa */}
                  <path d="M454 176 L562 178 L608 242 L575 372 L516 378 L468 265 Z" />
                  {/* Middle East & Asia */}
                  <path d="M578 148 L758 108 L866 168 L834 265 L736 276 L678 268 L612 235 Z" />
                  {/* Australia / Oceania */}
                  <path d="M784 330 L884 328 L902 390 L806 398 Z" />
                </g>

                {/* Base Dimmed Routes (always visible for context) */}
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
                    strokeDasharray="480"
                    className="active-route-arc"
                  />
                ))}

                {/* Hub Nodes & Labels */}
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
                          r="13"
                          fill="#48D9C5"
                          opacity="0.18"
                        />
                      )}
                      <circle
                        cx={hub.x}
                        cy={hub.y}
                        r={isHighlighted ? 6.5 : 4.5}
                        fill={isHighlighted ? "#48D9C5" : "#64748B"}
                        stroke="#041538"
                        strokeWidth="2"
                      />
                      <text
                        x={hub.x}
                        y={hub.y - 14}
                        textAnchor="middle"
                        fill={isHighlighted ? "#FFFFFF" : "#94A3B8"}
                        fontSize="11.5"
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
            {visibleHubs.map((hub) => (
              <article
                key={hub.id}
                className="hub-card rounded-2xl bg-slate-50 border border-slate-200/90 hover:bg-white hover:border-[#1EA896]/50 hover:shadow-md transition-[background-color,border-color,box-shadow] duration-300 p-6 sm:p-7 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <span className="px-3 py-1 rounded-full bg-[#051B4C] text-[#48D9C5] text-[11px] font-semibold uppercase tracking-wider">
                      {hub.role}
                    </span>
                    <RiMapPinLine size={19} className="text-[#1EA896] shrink-0" />
                  </div>

                  <h3 className="text-2xl font-bold text-[#051B4C] tracking-tight">
                    {hub.region}
                  </h3>

                  <p className="mt-1.5 text-xs font-semibold text-[#0066CC] flex items-center gap-1.5">
                    <RiAnchorLine size={14} className="shrink-0" />
                    <span>{hub.ports}</span>
                  </p>

                  <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                    {hub.summary}
                  </p>

                  <ul className="mt-5 pt-4 border-t border-slate-200/75 space-y-2">
                    {hub.commodities.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-700"
                      >
                        <RiCheckboxCircleLine
                          size={16}
                          className="text-[#1EA896] shrink-0 mt-0.5"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 pt-4 border-t border-slate-200/70">
                  <Link
                    to={`/contact?region=${encodeURIComponent(hub.region)}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#051B4C] hover:text-[#1EA896] transition-colors group"
                  >
                    <span>Inquire for {hub.region} Corridor</span>
                    <RiArrowRightUpLine
                      size={17}
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 3. MULTI-MODAL FREIGHT CAPABILITIES ==================== */}
      <section className="py-16 lg:py-24 bg-slate-50 border-y border-slate-200/75">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-7 h-[2px] bg-[#1EA896]" />
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0066CC]">
                  Logistics Infrastructure
                </p>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#051B4C] tracking-tight">
                Freight Modes Matched to Every Commodity
              </h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Transit windows and vessel routing depend on seasonal carrier
              schedules, cargo type, and destination port requirements.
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

      {/* ==================== 4. TRADE COMPLIANCE & PORT SUPPORT ==================== */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Intro */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <span className="w-7 h-[2px] bg-[#1EA896]" />
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0066CC]">
                  Cross-Border Governance
                </p>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#051B4C] tracking-tight leading-tight">
                Compliance Built Into Every Trade Lane
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Moving agricultural goods, frozen protein, crude oil, and Indian
                cotton across borders demands exact paperwork. Our trade desk
                coordinates pre-shipment inspections, origin certificates, and
                shipping instructions so consignments clear smoothly.
              </p>

              <div className="pt-2 flex flex-wrap gap-2.5">
                {["FOB", "CIF", "CFR", "Ex-Works", "LC / Wire Aligned"].map(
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

      {/* ==================== 5. CORRIDOR INQUIRY CTA ==================== */}
      <section className="py-16 lg:py-24 px-5 sm:px-8 lg:px-10 bg-slate-50 border-t border-slate-200/75">
        <div className="net-cta max-w-7xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#051B4C] via-[#07286A] to-[#0B4B75] text-white px-6 py-14 sm:px-12 sm:py-16 lg:px-16 shadow-[0_24px_60px_-15px_rgba(5,27,76,0.45)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#48D9C5]/20 blur-[90px]"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#48D9C5]">
                Expand Into Your Destination Port
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Shipping to a Port Outside Our Listed Hubs?
              </h2>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                Share your destination port, target commodity, and volume. Our
                logistics partners can quote custom ocean, reefer, or air routes
                tailored to your import schedule.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-sm bg-[#1EA896] hover:bg-[#189484] text-white text-sm sm:text-base font-semibold shadow-lg transition-colors duration-300 group"
              >
                <span>Request Route Quote</span>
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