import React, { useState, useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiCloseLine,
  RiCheckboxCircleLine,
  RiShieldCheckLine,
  RiShipLine,
  RiGlobalLine,
  RiMapPinLine,
  RiFileList3Line,
  RiBox3Line,
  RiTempColdLine,
  RiScales3Line,
  RiBuilding2Line,
  RiCheckLine,
} from "@remixicon/react";
import Footer from "../footer/footer";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Distinct Pexels Hero Media (Port Gantry Cranes & Container Loading)
const PRODUCTS_HERO_POSTER =
  "https://images.pexels.com/photos/15674629/pexels-photo-15674629.jpeg?auto=compress&cs=tinysrgb&w=1920";

const PRODUCTS_HERO_VIDEOS = [
  'https://www.pexels.com/download/video/30899351/'
];

const CATEGORIES = [
  { id: "all", label: "All Products" },
  { id: "agro", label: "Agro & Softs" },
  { id: "protein", label: "Beef & Poultry" },
  { id: "energy", label: "Energy & Crude" },
  { id: "cotton", label: "Indian Cotton" },
];

const PRODUCTS_CATALOG = [
  {
    id: "coffee",
    name: "Coffee",
    category: "agro",
    badge: "Major Export",
    origin: "Brazil & Global Origins",
    summary:
      "Green Arabica and Robusta coffee beans sourced in commercial volumes for roasters, blenders, and international distributors.",
    image:
      "https://images.pexels.com/photos/2868982/pexels-photo-2868982.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Stacked burlap sacks of export-grade Brazilian coffee beans",
    highlights: ["Arabica & Robusta Grades", "60 kg Jute Bags / Bulk", "FOB & CIF Terms"],
    specs: {
      grades: "Green Arabica (NY 2/3, Fine Cup / Good Cup) & Conilon Robusta",
      packaging: "60 kg jute sacks, GrainPro lined bags, or 1 MT jumbo bulk bags",
      shipping: "20ft FCL container loads (typically 18–19.2 MT per container)",
      compliance: "Phytosanitary certificate, ICO Certificate of Origin, moisture & screen analysis",
    },
  },
  {
    id: "sugar",
    name: "Brazilian Sugar",
    category: "agro",
    badge: "Major Export",
    origin: "Brazil (Santos / Paranaguá)",
    summary:
      "Direct wholesale sugar sourcing and international distribution for food processors, packers, and regional commodity buyers.",
    image:
      "https://images.pexels.com/photos/37105770/pexels-photo-37105770.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Refined white crystal Brazilian sugar",
    highlights: ["ICUMSA 45 & VHP", "50 kg PP Bags / Breakbulk", "Spot & Annual Contracts"],
    specs: {
      grades: "Refined White ICUMSA 45, Crystal ICUMSA 150, and Raw VHP 600–1200",
      packaging: "50 kg polypropylene bags with polyethylene liner, or bulk vessel",
      shipping: "Containerized FCL or chartered bulk shipments based on volume",
      compliance: "SGS / Intertek pre-shipment inspection, health & non-radioactivity certificates",
    },
  },
  {
    id: "soybeans",
    name: "Soybeans",
    category: "agro",
    badge: "Major Export",
    origin: "Brazil & South America",
    summary:
      "High-protein yellow soybeans supplied for oil crushing, animal feed manufacturing, and international food-grade buyers.",
    image:
      "https://images.pexels.com/photos/31226914/pexels-photo-31226914.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Harvested yellow soybeans ready for export processing",
    highlights: ["GMO & Non-GMO Lots", "Feed & Crushing Grade", "Bulk & Containerized"],
    specs: {
      grades: "Grade 2 Yellow Soybeans (crushing, feed, or food-grade options subject to availability)",
      packaging: "Bulk in vessel holds, 20ft FCL container liners, or 50 kg / 1 MT jumbo bags",
      shipping: "Spot and seasonal harvest shipments via major export terminals",
      compliance: "Moisture, protein, foreign-matter lab report & phytosanitary clearance",
    },
  },
  {
    id: "corn",
    name: "Corn (Yellow Maize)",
    category: "agro",
    badge: "Major Export",
    origin: "Brazil & Verified Origins",
    summary:
      "Export-grade yellow corn supplied consistently to livestock feed mills, starch processors, and regional grain importers.",
    image:
      "https://images.pexels.com/photos/12944752/pexels-photo-12944752.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Close-up of harvested yellow corn cobs",
    highlights: ["Feed & Industrial Grade", "Low Moisture Control", "Bulk / Bagged Supply"],
    specs: {
      grades: "Yellow Maize No. 2 (feed grade and milling grade subject to harvest availability)",
      packaging: "Bulk vessel, 20ft FCL bulk liners, or 50 kg PP bags",
      shipping: "FOB / CIF port delivery aligned with buyer discharge schedules",
      compliance: "Aflatoxin testing, fumigation certificate, and weight/quality verification",
    },
  },
  {
    id: "beef-poultry",
    name: "Beef & Poultry",
    category: "protein",
    badge: "Major Export",
    origin: "Brazil & Approved Plants",
    summary:
      "Temperature-controlled frozen beef cuts and poultry consignments sourced from export-licensed processing facilities.",
    image:
      "https://images.pexels.com/photos/39624852/pexels-photo-39624852.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Assorted export-grade beef and meat cuts in refrigerated display",
    highlights: ["40ft Reefer Cold Chain", "Halal Options Available", "Export-Licensed Plants"],
    specs: {
      grades: "Frozen boneless beef cuts, whole chicken, chicken paws, leg quarters, and breast fillets",
      packaging: "Vacuum-packed / poly-lined master export cartons (10–20 kg standard)",
      shipping: "40ft High-Cube Reefer containers maintained at -18°C",
      compliance: "Veterinary health certificate, Halal certification (on request), plant SIF/export approval",
    },
  },
  {
    id: "crude-oil",
    name: "Crude Oil",
    category: "energy",
    badge: "Major Export",
    origin: "Global Producing Hubs",
    summary:
      "Commercial crude oil allocations facilitated for qualified refineries, trading desks, and accredited institutional energy buyers.",
    image:
      "https://images.pexels.com/photos/15970028/pexels-photo-15970028.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Oil refinery infrastructure and industrial petroleum tanker wagons",
    highlights: ["Verified Allocation Desk", "FOB / CIF Tanker", "Strict KYC & Compliance"],
    specs: {
      grades: "Export-grade crude blends matched to refinery assay specifications and availability",
      packaging: "Bulk marine tanker shipments (Aframax / Suezmax / VLCC parcels)",
      shipping: "FOB terminal loading or CIF destination port discharge",
      compliance: "Full buyer KYC/CIS verification, SGS/Saybolt Q&Q assay, and banking instrument protocols",
    },
  },
  {
    id: "cotton-india",
    name: "Indian Cotton & Textile Inputs",
    category: "cotton",
    badge: "Direct India Producers",
    origin: "India (Multi-State Network)",
    summary:
      "Direct access to an extensive network of Indian cotton producers, ginning units, spinning mills, and textile manufacturers.",
    image:
      "https://images.pexels.com/photos/35161303/pexels-photo-35161303.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Raw white cotton boll growing on plant in India",
    highlights: ["Large Indian Producer Base", "Raw Bales, Yarn & Fabric", "Custom Mill Specs"],
    specs: {
      grades: "Shankar-6, MCU-5, DCH-32 raw cotton bales; combed/carded yarns; greige & finished fabrics",
      packaging: "Standard pressed export bales (approx. 170 kg), palletized yarn cones, or fabric rolls",
      shipping: "20ft / 40ft High-Cube FCL from Mundra, Nhava Sheva (JNPT), or Tuticorin ports",
      compliance: "HVI fiber test reports (staple length, micronaire, strength) & mill quality certificates",
    },
  },
];

const INDIAN_COTTON_PILLARS = [
  {
    title: "Raw Cotton Bales",
    desc: "Direct sourcing from ginning and pressing clusters across major Indian cotton belts—including Shankar-6 and long-staple varieties.",
  },
  {
    title: "Cotton Yarns",
    desc: "Carded, combed, compact, and open-end yarns supplied across commercial counts for weaving and knitting buyers.",
  },
  {
    title: "Greige & Finished Fabrics",
    desc: "Woven and knitted cotton fabrics produced to buyer GSM, width, and dye specifications through vetted Indian mills.",
  },
  {
    title: "Apparel & Uniform Runs",
    desc: "Seamless extension into T-shirts, shirts, trousers, and workwear via partner cut-and-sew export units.",
  },
];

const TRADE_ASSURANCE = [
  {
    icon: RiShieldCheckLine,
    title: "Third-Party Inspection",
    desc: "Independent pre-shipment weight, grade, and quality verification (e.g., SGS or Intertek) arranged per contract terms.",
  },
  {
    icon: RiShipLine,
    title: "Multi-Modal Logistics",
    desc: "Dry containers, 40ft reefers for cold-chain meat, bulk vessels for grains, and tanker parcels for energy cargoes.",
  },
  {
    icon: RiFileList3Line,
    title: "Complete Export Paperwork",
    desc: "Commercial invoices, bills of lading, phytosanitary/veterinary certificates, and origin documents managed accurately.",
  },
  {
    icon: RiScales3Line,
    title: "Flexible Commercial Terms",
    desc: "Structured around FOB, CIF, and CFR terms with clear milestone communication from inquiry through port discharge.",
  },
];

const Products = () => {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const pageRef = useRef(null);
  const gridRef = useRef(null);

  const filteredProducts =
    activeCategory === "all"
      ? PRODUCTS_CATALOG
      : PRODUCTS_CATALOG.filter((item) => item.category === activeCategory);

  // Close spec modal on Escape key and lock background scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setSelectedProduct(null);
    };
    if (selectedProduct) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProduct]);

  // Initial page load & scroll-triggered animations
  useGSAP(
    () => {
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      heroTl
        .fromTo(
          ".prod-kicker",
          { x: -20, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, clearProps: "transform,opacity" }
        )
        .fromTo(
          ".prod-title",
          { y: 34, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, clearProps: "transform,opacity" },
          "-=0.25"
        )
        .fromTo(
          ".prod-lead",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, clearProps: "transform,opacity" },
          "-=0.35"
        )
        .fromTo(
          ".prod-chip",
          { y: 14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.06,
            clearProps: "transform,opacity",
          },
          "-=0.25"
        );

      // Parallax on Hero Video
      gsap.to(".prod-hero-bg", {
        yPercent: 12,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: ".prod-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // Indian Cotton Spotlight Reveal
      gsap.fromTo(
        ".cotton-left",
        { x: -30, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".cotton-section",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".cotton-pillar",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".cotton-pillars-grid",
            start: "top 84%",
            once: true,
          },
        }
      );

      // Trade Assurance Strip Reveal
      gsap.fromTo(
        ".assurance-card",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".assurance-grid",
            start: "top 84%",
            once: true,
          },
        }
      );

      // Final CTA Reveal
      gsap.fromTo(
        ".prod-cta",
        { y: 32, scale: 0.98, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".prod-cta",
            start: "top 86%",
            once: true,
          },
        }
      );
    },
    { scope: pageRef }
  );

  // Smooth card entrance whenever the category filter changes
  useGSAP(
    () => {
      gsap.fromTo(
        ".catalog-card",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.08,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    },
    { scope: gridRef, dependencies: [activeCategory] }
  );

  return (
    <div ref={pageRef} className="overflow-x-hidden bg-white text-slate-900">
      {/* ==================== 1. FULL-BLEED VIDEO HERO ==================== */}
      <section className="prod-hero relative min-h-[66vh] lg:min-h-[74vh] flex items-center bg-[#051B4C] text-white overflow-hidden">
        <div className="prod-hero-bg absolute inset-0 w-full h-full">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={PRODUCTS_HERO_POSTER}
            className="w-full h-full object-cover object-center"
          >
            {PRODUCTS_HERO_VIDEOS.map((src) => (
              <source key={src} src={src} type="video/mp4" />
            ))}
          </video>
        </div>

        {/* Directional Navy Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04183D]/95 via-[#051B4C]/82 to-[#051B4C]/45"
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
            <div className="prod-kicker flex items-center gap-3 mb-5">
              <span className="w-8 h-[2px] bg-[#48D9C5]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#48D9C5]">
                Global Commodity &amp; Textile Portfolio
              </span>
            </div>

            <h1 className="prod-title text-4xl sm:text-5xl lg:text-[58px] font-extrabold tracking-tight leading-[1.08]">
              Major Exports &amp;{" "}
              <span className="text-[#48D9C5]">Direct Origin Sourcing.</span>
            </h1>

            <p className="prod-lead mt-6 text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
              From high-volume agricultural, protein, and energy commodities to
              our deep network of Indian cotton producers—every consignment is
              backed by verified sourcing and export-ready documentation.
            </p>

            {/* Quick Commodity Chips */}
            <div className="mt-8 flex flex-wrap gap-2.5">
              {[
                "Coffee",
                "Sugar",
                "Soybeans",
                "Corn",
                "Beef & Poultry",
                "Crude Oil",
                "Indian Cotton",
              ].map((label) => (
                <span
                  key={label}
                  className="prod-chip px-3.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-xs text-xs font-semibold text-slate-100"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. INTERACTIVE PRODUCT CATALOG ==================== */}
      <section className="py-16 sm:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          {/* Header + Filter Controls */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-7 h-[2px] bg-[#1EA896]" />
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0066CC]">
                  Commercial Export Lines
                </p>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#051B4C] tracking-tight">
                Major Exports &amp; Core Commodities
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base">
                Browse our active export categories below. Specifications,
                packaging, and minimum order quantities are tailored per inquiry
                and current supplier availability.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter products by category"
              className="flex flex-wrap gap-2"
            >
              {CATEGORIES.map((cat) => {
                const isActive = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                      isActive
                        ? "bg-[#051B4C] text-white shadow-sm"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Product Cards Grid */}
          <div
            ref={gridRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8"
          >
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="catalog-card group flex flex-col rounded-2xl bg-white border border-slate-200/90 hover:border-[#1EA896]/55 overflow-hidden shadow-xs hover:shadow-[0_20px_45px_-18px_rgba(5,27,76,0.16)] transition-[border-color,box-shadow] duration-300"
              >
                {/* Product Photography */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#051B4C]/65 via-transparent to-transparent" />

                  {/* Top Badge */}
                  <span
                    className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold shadow-xs ${
                      product.category === "cotton"
                        ? "bg-[#1EA896] text-white"
                        : "bg-white/95 text-[#051B4C]"
                    }`}
                  >
                    {product.badge}
                  </span>

                  {/* Origin Tag */}
                  <span className="absolute bottom-3.5 left-4 inline-flex items-center gap-1.5 text-xs font-medium text-white/95">
                    <RiMapPinLine size={14} className="text-[#48D9C5]" />
                    <span>{product.origin}</span>
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#051B4C] tracking-tight group-hover:text-[#0066CC] transition-colors">
                      {product.name}
                    </h3>
                    <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
                      {product.summary}
                    </p>

                    {/* Key Highlights */}
                    <ul className="mt-4 space-y-1.5">
                      {product.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-center gap-2 text-xs font-medium text-slate-700"
                        >
                          <RiCheckLine
                            size={15}
                            className="text-[#1EA896] shrink-0"
                          />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Row */}
                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      className="text-xs sm:text-sm font-semibold text-[#051B4C] hover:text-[#0066CC] underline underline-offset-4 cursor-pointer transition-colors"
                    >
                      View Trade Specs
                    </button>

                    <Link
                      to={`/contact?product=${encodeURIComponent(product.name)}`}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-sm bg-[#1EA896] hover:bg-[#189484] text-white text-xs font-semibold transition-colors duration-200 group/btn"
                    >
                      <span>Request RFQ</span>
                      <RiArrowRightUpLine
                        size={15}
                        className="transition-transform duration-200 group-hover/btn:translate-x-0.5 group-hover/btn:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 3. INDIAN COTTON PRODUCER SPOTLIGHT ==================== */}
      <section className="cotton-section py-16 sm:py-20 lg:py-24 bg-[#051B4C] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 w-96 h-96 rounded-full bg-[#0066CC]/30 blur-[110px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-24 w-96 h-96 rounded-full bg-[#1EA896]/20 blur-[110px]"
        />

        <div className="relative max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Spotlight Copy + Visual */}
            <div className="cotton-left lg:col-span-5 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15">
                <RiBuilding2Line size={15} className="text-[#48D9C5]" />
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#48D9C5]">
                  India Sourcing Advantage
                </span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight leading-tight">
                Extensive Network of{" "}
                <span className="text-[#48D9C5]">Indian Cotton Producers</span>
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Alongside our international commodity exports, we work directly
                with multiple verified cotton producers, ginners, and spinning
                mills across India—giving international buyers reliable access
                to raw bales, yarns, fabrics, and finished garments at
                competitive factory-gate pricing.
              </p>

              <div className="rounded-2xl overflow-hidden border border-white/15 shadow-xl">
                <img
                  src="https://images.pexels.com/photos/236748/pexels-photo-236748.jpeg?auto=compress&cs=tinysrgb&w=1000"
                  alt="Indian cotton textile production rolls in a mill"
                  loading="lazy"
                  className="w-full h-56 object-cover object-center"
                />
              </div>

              <div className="pt-1">
                <Link
                  to="/contact?product=Indian%20Cotton"
                  className="inline-flex items-center gap-2.5 px-6 py-3.5 rounded-sm bg-[#1EA896] hover:bg-[#189484] text-white text-sm font-semibold transition-colors duration-300 group"
                >
                  <span>Source Cotton From India</span>
                  <RiArrowRightLine
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </div>

            {/* Right 4-Pillar Producer Capabilities */}
            <div className="cotton-pillars-grid lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {INDIAN_COTTON_PILLARS.map((pillar, idx) => (
                <div
                  key={pillar.title}
                  className="cotton-pillar rounded-2xl bg-white/[0.06] border border-white/12 backdrop-blur-md p-6 sm:p-7 hover:bg-white/[0.1] hover:border-[#48D9C5]/40 transition-[background-color,border-color] duration-300"
                >
                  <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-[#48D9C5] mb-3">
                    0{idx + 1} • India Origin
                  </span>
                  <h3 className="text-xl font-bold text-white mb-2.5">
                    {pillar.title}
                  </h3>
                  <p className="text-sm text-slate-300 leading-relaxed">
                    {pillar.desc}
                  </p>
                </div>
              ))}

              {/* Key Ports Strip */}
              <div className="cotton-pillar sm:col-span-2 rounded-2xl bg-white/[0.04] border border-white/10 p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-2.5 text-sm text-slate-200">
                  <RiGlobalLine size={19} className="text-[#48D9C5] shrink-0" />
                  <span className="font-semibold">Major Indian Export Ports:</span>
                  <span className="text-slate-300">
                    Mundra • Nhava Sheva (JNPT) • Tuticorin • Pipavav
                  </span>
                </div>
                <span className="text-xs font-semibold uppercase tracking-widest text-[#48D9C5]">
                  FCL &amp; LCL Ready
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 4. TRADE & LOGISTICS ASSURANCE ==================== */}
      <section className="py-16 lg:py-24 bg-slate-50 border-y border-slate-200/75">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#1EA896] mb-2.5">
              Export Execution Standards
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#051B4C] tracking-tight">
              Built for Bulk, Cold-Chain &amp; Containerized Cargo
            </h2>
          </div>

          <div className="assurance-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {TRADE_ASSURANCE.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="assurance-card rounded-2xl bg-white border border-slate-200/85 p-6 shadow-xs"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#051B4C] text-[#48D9C5] flex items-center justify-center mb-5">
                    <Icon size={22} />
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
      </section>

      {/* ==================== 5. CUSTOM SOURCING CTA ==================== */}
      <section className="py-16 lg:py-24 px-5 sm:px-8 lg:px-10 bg-white">
        <div className="prod-cta max-w-7xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#051B4C] via-[#07286A] to-[#0B4B75] text-white px-6 py-14 sm:px-12 sm:py-16 lg:px-16 shadow-[0_24px_60px_-15px_rgba(5,27,76,0.45)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#48D9C5]/20 blur-[90px]"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#48D9C5]">
                Custom Requirements Welcome
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Need a Specific Grade, Volume, or Destination Port?
              </h2>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                Send your product specs, target quantity, and preferred
                Incoterms (FOB/CIF). Our trade desk will share current supplier
                availability and a formal quotation.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-sm bg-[#1EA896] hover:bg-[#189484] text-white text-sm sm:text-base font-semibold shadow-lg transition-colors duration-300 group"
              >
                <span>Submit Your RFQ</span>
                <RiArrowRightLine
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center justify-center px-7 py-4 rounded-sm bg-white/10 hover:bg-white/20 border border-white/40 text-white text-sm sm:text-base font-semibold transition-colors duration-300"
              >
                About Our Company
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. TRADE SPECIFICATIONS MODAL ==================== */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="spec-modal-title"
          onClick={() => setSelectedProduct(null)}
          className="fixed inset-0 z-50 bg-[#051B4C]/65 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-white shadow-2xl border border-slate-200"
          >
            {/* Modal Image Header */}
            <div className="relative h-48 sm:h-56 w-full overflow-hidden">
              <img
                src={selectedProduct.image}
                alt={selectedProduct.alt}
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#051B4C]/90 via-[#051B4C]/35 to-transparent" />

              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close specifications"
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-[#051B4C] flex items-center justify-center shadow-md cursor-pointer transition-colors"
              >
                <RiCloseLine size={22} />
              </button>

              <div className="absolute bottom-5 left-6 right-6 text-white">
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#1EA896] text-[11px] font-semibold uppercase tracking-wider mb-2">
                  {selectedProduct.origin}
                </span>
                <h3
                  id="spec-modal-title"
                  className="text-2xl sm:text-3xl font-bold tracking-tight"
                >
                  {selectedProduct.name}
                </h3>
              </div>
            </div>

            {/* Modal Specification Rows (Vertical Line-by-Line Layout) */}
            <div className="p-6 sm:p-8 space-y-5">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                {selectedProduct.summary}
              </p>

              <div className="divide-y divide-slate-100 border-y border-slate-200/80">
                <div className="py-3.5 flex items-start gap-3">
                  <RiCheckboxCircleLine
                    size={19}
                    className="text-[#1EA896] shrink-0 mt-0.5"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Available Grades &amp; Varieties
                    </p>
                    <p className="text-sm text-slate-800 mt-0.5">
                      {selectedProduct.specs.grades}
                    </p>
                  </div>
                </div>

                <div className="py-3.5 flex items-start gap-3">
                  <RiBox3Line
                    size={19}
                    className="text-[#1EA896] shrink-0 mt-0.5"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Packaging Options
                    </p>
                    <p className="text-sm text-slate-800 mt-0.5">
                      {selectedProduct.specs.packaging}
                    </p>
                  </div>
                </div>

                <div className="py-3.5 flex items-start gap-3">
                  {selectedProduct.category === "protein" ? (
                    <RiTempColdLine
                      size={19}
                      className="text-[#1EA896] shrink-0 mt-0.5"
                    />
                  ) : (
                    <RiShipLine
                      size={19}
                      className="text-[#1EA896] shrink-0 mt-0.5"
                    />
                  )}
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Shipping &amp; Freight
                    </p>
                    <p className="text-sm text-slate-800 mt-0.5">
                      {selectedProduct.specs.shipping}
                    </p>
                  </div>
                </div>

                <div className="py-3.5 flex items-start gap-3">
                  <RiShieldCheckLine
                    size={19}
                    className="text-[#1EA896] shrink-0 mt-0.5"
                  />
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Quality &amp; Documentation
                    </p>
                    <p className="text-sm text-slate-800 mt-0.5">
                      {selectedProduct.specs.compliance}
                    </p>
                  </div>
                </div>
              </div>

              <p className="text-xs text-slate-500">
                Note: Final specifications, pricing, and delivery timelines are
                confirmed per formal RFQ based on verified supplier availability.
              </p>

              <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedProduct(null)}
                  className="px-5 py-2.5 rounded-sm border border-slate-300 text-slate-700 hover:bg-slate-100 text-sm font-semibold cursor-pointer transition-colors"
                >
                  Close
                </button>
                <Link
                  to={`/contact?product=${encodeURIComponent(
                    selectedProduct.name
                  )}`}
                  onClick={() => setSelectedProduct(null)}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-sm bg-[#1EA896] hover:bg-[#189484] text-white text-sm font-semibold transition-colors"
                >
                  <span>Request RFQ for {selectedProduct.name}</span>
                  <RiArrowRightLine size={17} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
      <Footer />
    </div>
  );
};

export default Products;