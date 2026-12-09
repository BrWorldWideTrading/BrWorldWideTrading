import React, { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  RiArrowRightLine,
  RiArrowRightUpLine,
  RiArrowDownLine,
  RiShipLine,
  RiPlaneLine,
  RiTruckLine,
  RiShieldCheckLine,
  RiFileList3Line,
  RiSearchLine,
  RiTimeLine,
  RiCustomerService2Line,
  RiLineChartLine,
  RiAwardLine,
} from "@remixicon/react";
import Footer from "../footer/footer";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Pexels Hero Media (Container Ship Video + Sunset Cargo Ship Poster)
const HERO_POSTER =
  "https://images.pexels.com/photos/15674629/pexels-photo-15674629.jpeg?auto=compress&cs=tinysrgb&w=1920";

const HERO_VIDEOS = [
  "https://videos.pexels.com/video-files/9211525/9211525-hd_1920_1080_25fps.mp4",
  "https://videos.pexels.com/video-files/3840442/3840442-hd_1920_1080_25fps.mp4",
  "https://videos.pexels.com/video-files/15187013/15187013-hd_1920_1080_30fps.mp4",
];

const MARQUEE_ITEMS = [
  "Garments & Textiles",
  "Brazilian Sugar Supply",
  "Cotton, Yarn & Fabrics",
  "Agricultural Commodities",
  "Ocean & Air Freight",
  "Verified Global Suppliers",
  "FOB & CIF Contracts",
  "Customs & Trade Compliance",
];

const STATS = [
  { value: 15, suffix: "+", label: "Countries Connected" },
  { value: 30, suffix: "+", label: "Verified Global Suppliers" },
  { value: 120, suffix: "+", label: "Shipments Fulfilled" },
  { value: 98, suffix: "%", label: "On-Time Dispatch Rate" },
];

const PRODUCTS = [
  {
    title: "Garments & Textiles",
    desc: "Europian style polo-neck T-shirts, shirts, trousers, uniforms, fabrics, Indian ethnic wear and other apparel.",
    tag: "Apparel & Uniforms",
    image:
      "https://images.pexels.com/photos/581087/pexels-photo-581087.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Neatly folded stack of assorted garments and t-shirts",
  },
  {
    title: "ICUMSA 45 Sugar",
    desc: "Sugar sourcing, wholesale supply and international distribution.",
    tag: "Wholesale Supply",
    image:
      "https://images.pexels.com/photos/37105770/pexels-photo-37105770.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Close-up of refined white sugar crystals",
  },
  {
    title: "Textile Materials",
    desc: "Cotton, yarn and fabrics, subject to actual sourcing availability.",
    tag: "Raw Materials",
    image:
      "https://images.pexels.com/photos/236748/pexels-photo-236748.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Industrial rolls of textile fabrics stored in a mill",
  },
  {
    title: "Other Commodities",
    desc: "Additional agricultural commodities based on verified supplier availability.",
    tag: "Agro Trade",
    image:
      "https://images.pexels.com/photos/31226914/pexels-photo-31226914.jpeg?auto=compress&cs=tinysrgb&w=1000",
    alt: "Harvested agricultural grain and soybean commodities",
  },
];

const PROCESS_STEPS = [
  {
    step: "01",
    icon: RiSearchLine,
    title: "Requirement & Sourcing",
    desc: "We align on specifications, volume, and target pricing, then match your RFQ with vetted mills and producers.",
  },
  {
    step: "02",
    icon: RiShieldCheckLine,
    title: "Quality & Compliance",
    desc: "Pre-shipment inspections, lab certifications, and full export documentation keep customs clearance predictable.",
  },
  {
    step: "03",
    icon: RiShipLine,
    title: "Freight & Customs",
    desc: "Optimized sea, air, or multi-modal routing with end-to-end customs handling and cargo insurance.",
  },
  {
    step: "04",
    icon: RiTruckLine,
    title: "Port-to-Door Delivery",
    desc: "Clear milestone tracking from factory loading bay to destination port or final warehouse handover.",
  },
];

const WHY_CHOOSE_US = [
  {
    icon: RiAwardLine,
    title: "Direct Manufacturer Network",
    desc: "Work closer to the source with audited factories and sugar mills for transparent FOB and CIF pricing.",
  },
  {
    icon: RiFileList3Line,
    title: "Accurate Trade Documentation",
    desc: "Bills of lading, certificates of origin, HS codes, and LC compliance handled cleanly on every lot.",
  },
  {
    icon: RiTimeLine,
    title: "Dependable Transit Windows",
    desc: "Established ocean and air carrier partnerships keep inventory schedules consistent across peak seasons.",
  },
  {
    icon: RiCustomerService2Line,
    title: "Dedicated Trade Desk",
    desc: "A single responsive contact from initial RFQ to vessel discharge across international time zones.",
  },
];

const Home = () => {
  const pageRef = useRef(null);

  useGSAP(
    () => {
      // 1. Hero Entrance Timeline
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      heroTl
        .fromTo(
          ".hero-kicker",
          { x: -24, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.55, clearProps: "transform,opacity" }
        )
        .fromTo(
          ".hero-line",
          { y: 42, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.1,
            clearProps: "transform,opacity",
          },
          "-=0.25"
        )
        .fromTo(
          ".hero-meta",
          { y: 18, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, clearProps: "transform,opacity" },
          "-=0.35"
        )
        .fromTo(
          ".hero-cta",
          { y: 18, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            clearProps: "transform,opacity",
          },
          "-=0.25"
        );

      // 2. Subtle Parallax on Hero Background Video
      gsap.to(".hero-bg-media", {
        yPercent: 12,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero-section",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // 3. Seamless Infinite Marquee
      gsap.to(".marquee-track", {
        xPercent: -50,
        duration: 28,
        repeat: -1,
        ease: "none",
      });

      // 4. Stats Counter Animation
      const statEls = gsap.utils.toArray(".stat-number");
      statEls.forEach((el) => {
        const target = Number(el.dataset.target || 0);
        const suffix = el.dataset.suffix || "";
        const counter = { val: 0 };

        gsap.to(counter, {
          val: target,
          duration: 1.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: el,
            start: "top 88%",
            once: true,
          },
          onUpdate: () => {
            el.textContent = `${Math.round(counter.val).toLocaleString()}${suffix}`;
          },
        });
      });

      gsap.fromTo(
        ".stat-card",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".stats-grid",
            start: "top 86%",
            once: true,
          },
        }
      );

      // 5. Our Products Cards Stagger Reveal
      gsap.fromTo(
        ".product-card",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".products-grid",
            start: "top 82%",
            once: true,
          },
        }
      );

      // 6. Process Line & Steps Reveal
      gsap.fromTo(
        ".process-line",
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".process-section",
            start: "top 78%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".process-card",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.11,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".process-section",
            start: "top 80%",
            once: true,
          },
        }
      );

      // 7. Why Partner Section Reveal
      gsap.fromTo(
        ".why-left",
        { x: -28, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".why-section",
            start: "top 82%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".why-card",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".why-grid",
            start: "top 82%",
            once: true,
          },
        }
      );

      // 8. Final CTA Banner Reveal
      gsap.fromTo(
        ".cta-banner",
        { y: 34, scale: 0.98, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          duration: 0.75,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".cta-banner",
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
      <section className="hero-section relative min-h-[82vh] lg:min-h-[88vh] flex items-center bg-[#051B4C] text-white overflow-hidden">
        {/* Background Video + Poster Fallback */}
        <div className="hero-bg-media absolute inset-0 w-full h-full">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={HERO_POSTER}
            className="w-full h-full object-cover object-center"
          >
            {HERO_VIDEOS.map((src) => (
              <source key={src} src={src} type="video/mp4" />
            ))}
          </video>
        </div>

        {/* Directional Deep Ocean Navy Gradient Overlay (Matches Reference Mood) */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04183D]/95 via-[#062354]/78 to-[#051B4C]/35"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#041436]/85 via-transparent to-[#041436]/40"
        />

        {/* Subtle Architectural Grid Lines */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)",
            backgroundSize: "72px 72px",
          }}
        />

        {/* Hero Foreground Content */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 py-20 lg:py-28">
          <div className="max-w-3xl">
            {/* Kicker Line */}
            <div className="hero-kicker flex items-center gap-3 mb-6">
              <span className="w-8 h-[2px] bg-[#2DD4BF]" />
              <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.26em] text-slate-200/90">
                International Sourcing &amp; Trading
              </span>
            </div>

            {/* Stacked Editorial Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-extrabold tracking-tight leading-[1.04]">
              <span className="hero-line block text-white">Global Sourcing</span>
              <span className="hero-line block text-white">&amp;</span>
              <span className="hero-line block text-[#48D9C5]">Trading</span>
              <span className="hero-line block text-[#48D9C5]">Solutions</span>
            </h1>

            {/* Trade Categories Line */}
            <p className="hero-meta mt-7 text-sm sm:text-base text-slate-200/85 tracking-wide flex flex-wrap items-center gap-x-2.5 gap-y-1">
              <span>Garments &amp; Textiles</span>
              <span className="text-[#48D9C5]">•</span>
              <span>Brazilian Sugar</span>
              <span className="text-[#48D9C5]">•</span>
              <span>Textile Materials</span>
              <span className="text-[#48D9C5]">•</span>
              <span>Global Commodities</span>
            </p>

            {/* Primary & Secondary Buttons */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                to="/contact"
                className="hero-cta inline-flex items-center gap-3 px-7 py-3.5 rounded-sm bg-[#1EA896] hover:bg-[#189484] text-white text-sm font-semibold tracking-wide shadow-[0_12px_30px_-8px_rgba(30,168,150,0.65)] transition-colors duration-300 group"
              >
                <span>Request RFQ</span>
                <RiArrowRightLine
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/contact"
                className="hero-cta inline-flex items-center justify-center px-7 py-3.5 rounded-sm bg-white/5 hover:bg-white/15 border border-white/60 text-white text-sm font-semibold tracking-wide backdrop-blur-xs transition-colors duration-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>

        {/* Minimal Scroll Down Anchor */}
        <a
          href="#our-products"
          aria-label="Scroll to Our Products"
          className="hidden sm:inline-flex items-center gap-2 absolute bottom-7 right-8 z-10 text-xs uppercase tracking-[0.2em] text-slate-300 hover:text-[#48D9C5] transition-colors"
        >
          <span>Explore Products</span>
          <RiArrowDownLine size={16} className="animate-bounce" />
        </a>
      </section>

      {/* ==================== 2. INFINITE MARQUEE STRIP ==================== */}
      <div className="bg-[#051B4C] text-slate-100 py-3.5 overflow-hidden border-y border-white/10">
        <div className="marquee-track flex w-max items-center">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, idx) => (
            <div
              key={`${item}-${idx}`}
              className="flex items-center gap-6 px-6 text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] whitespace-nowrap"
            >
              <span>{item}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[#48D9C5]" />
            </div>
          ))}
        </div>
      </div>

      {/* ==================== 3. OUR PRODUCTS (PHOTO SHOWCASE) ==================== */}
      <section
        id="our-products"
        className="py-16 sm:py-20 lg:py-24 bg-white scroll-mt-20"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          {/* Section Header */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-14">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-7 h-[2px] bg-[#1EA896]" />
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0066CC]">
                  Core Supply Portfolio
                </p>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold text-[#051B4C] tracking-tight">
                Our Products
              </h2>
              <p className="mt-3 text-slate-600 text-sm sm:text-base leading-relaxed">
                Direct sourcing and international distribution across high-demand
                apparel, sugar, textile inputs, and agricultural commodities.
              </p>
            </div>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#051B4C] hover:text-[#1EA896] transition-colors group self-start md:self-auto"
            >
              <span>View Full Specifications</span>
              <RiArrowRightLine
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* 2x2 Visual Product Grid (Matches Reference Layout) */}
          <div className="products-grid grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
            {PRODUCTS.map((product) => (
              <article
                key={product.title}
                className="product-card group flex flex-col rounded-2xl bg-white border border-slate-200/85 hover:border-[#1EA896]/50 overflow-hidden shadow-xs hover:shadow-[0_20px_45px_-18px_rgba(5,27,76,0.16)] transition-[border-color,box-shadow] duration-300"
              >
                {/* Rounded Product Photography */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={product.image}
                    alt={product.alt}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#051B4C]/45 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300" />
                  <span className="absolute top-4 left-4 px-3 py-1 rounded-full bg-white/95 backdrop-blur-xs text-[#051B4C] text-xs font-semibold shadow-xs">
                    {product.tag}
                  </span>
                </div>

                {/* Card Copy */}
                <div className="p-6 sm:p-7 flex flex-col flex-1 justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-[#051B4C] tracking-tight group-hover:text-[#0066CC] transition-colors">
                      {product.title}
                    </h3>
                    <p className="mt-2.5 text-slate-600 text-sm sm:text-base leading-relaxed">
                      {product.desc}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between">
                    <Link
                      to="/contact"
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1EA896] hover:text-[#051B4C] transition-colors"
                    >
                      <span>Request Sourcing Quote</span>
                      <RiArrowRightUpLine
                        size={17}
                        className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                    <span className="text-xs font-medium text-slate-400">
                      FOB / CIF
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. GLOBAL REACH METRICS ==================== */}
      <section className="py-12 lg:py-16 bg-slate-50 border-y border-slate-200/75">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="stats-grid grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {STATS.map((stat) => (
              <div
                key={stat.label}
                className="stat-card rounded-2xl bg-white border border-slate-200/80 p-6 sm:p-7 shadow-xs hover:border-[#1EA896]/45 transition-colors duration-300"
              >
                <p
                  className="stat-number text-3xl sm:text-4xl font-extrabold text-[#051B4C] tracking-tight"
                  data-target={stat.value}
                  data-suffix={stat.suffix}
                >
                  0{stat.suffix}
                </p>
                <p className="mt-2 text-xs sm:text-sm font-medium text-slate-600">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 5. HOW WE TRADE (PROCESS) ==================== */}
      <section className="process-section py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#1EA896] mb-2.5">
              Streamlined Execution
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#051B4C] tracking-tight">
              From Origin Supplier to Destination Port
            </h2>
            <p className="mt-3 text-slate-600 text-sm sm:text-base">
              A disciplined four-step procurement and logistics framework built
              for commercial buyers and international distributors.
            </p>
          </div>

          <div className="relative">
            {/* Desktop Horizontal Connector */}
            <div
              aria-hidden="true"
              className="process-line hidden lg:block absolute top-11 left-[12%] right-[12%] h-[2px] bg-gradient-to-r from-[#051B4C] via-[#0066CC] to-[#1EA896] origin-left"
            />

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
              {PROCESS_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="process-card rounded-2xl bg-slate-50 border border-slate-200/80 p-6 hover:bg-white hover:shadow-md transition-[background-color,box-shadow] duration-300"
                  >
                    <div className="flex items-center justify-between mb-6">
                      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#051B4C] to-[#0066CC] text-white flex items-center justify-center shadow-md">
                        <Icon size={22} />
                      </div>
                      <span className="text-2xl font-extrabold text-slate-300/80 tracking-tight">
                        {item.step}
                      </span>
                    </div>
                    <h3 className="text-lg font-bold text-[#051B4C] mb-2">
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

      {/* ==================== 6. WHY PARTNER WITH US ==================== */}
      <section className="why-section py-16 lg:py-24 bg-slate-50 border-t border-slate-200/75">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="why-left lg:col-span-5 space-y-6">
              <div className="flex items-center gap-3">
                <span className="w-7 h-[2px] bg-[#1EA896]" />
                <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#0066CC]">
                  Why Partner With Us
                </p>
              </div>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#051B4C] tracking-tight leading-tight">
                Reliable Sourcing Across Global Supply Lanes
              </h2>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                BR Worldwide Trading pairs direct supplier verification with
                end-to-end freight coordination—so whether you are importing bulk
                Brazilian sugar, finished apparel, or textile inputs, your
                consignments move with clarity.
              </p>

              <div className="flex flex-wrap gap-3 pt-1">
                {[
                  { icon: RiShipLine, label: "Ocean FCL / LCL" },
                  { icon: RiPlaneLine, label: "Air Cargo" },
                  { icon: RiLineChartLine, label: "Wholesale Pricing" },
                ].map(({ icon: Icon, label }) => (
                  <div
                    key={label}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-white border border-slate-200 text-[#051B4C] text-xs font-semibold"
                  >
                    <Icon size={16} className="text-[#1EA896]" />
                    <span>{label}</span>
                  </div>
                ))}
              </div>

              <div className="pt-2">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-sm bg-[#051B4C] hover:bg-[#0066CC] text-white text-sm font-semibold transition-colors duration-300 group"
                >
                  <span>About BR Worldwide Trading</span>
                  <RiArrowRightUpLine
                    size={17}
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </div>

            <div className="why-grid lg:col-span-7 grid sm:grid-cols-2 gap-5">
              {WHY_CHOOSE_US.map((feature) => {
                const Icon = feature.icon;
                return (
                  <div
                    key={feature.title}
                    className="why-card rounded-2xl bg-white border border-slate-200/80 p-6 hover:border-[#1EA896]/50 hover:shadow-md transition-[border-color,box-shadow] duration-300"
                  >
                    <div className="w-11 h-11 rounded-xl bg-[#1EA896]/12 text-[#1EA896] flex items-center justify-center mb-4">
                      <Icon size={22} />
                    </div>
                    <h3 className="text-base font-bold text-[#051B4C] mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      {feature.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 7. FINAL RFQ CTA BANNER ==================== */}
      <section className="py-16 lg:py-24 px-5 sm:px-8 lg:px-10 bg-white">
        <div className="cta-banner max-w-7xl mx-auto relative overflow-hidden rounded-3xl bg-gradient-to-br from-[#051B4C] via-[#07286A] to-[#0B4B75] text-white px-6 py-14 sm:px-12 sm:py-16 lg:px-16 shadow-[0_24px_60px_-15px_rgba(5,27,76,0.45)]">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#48D9C5]/20 blur-[90px]"
          />

          <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#48D9C5]">
                Start Your Next Shipment
              </p>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
                Ready to Source Globally with Confidence?
              </h2>
              <p className="text-slate-200 text-sm sm:text-base leading-relaxed">
                Send your product specifications, volume, and destination port.
                Our trade desk will prepare a tailored sourcing and freight RFQ.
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
                to="/contact"
                className="inline-flex items-center justify-center px-7 py-4 rounded-sm bg-white/10 hover:bg-white/20 border border-white/40 text-white text-sm sm:text-base font-semibold transition-colors duration-300"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Home;