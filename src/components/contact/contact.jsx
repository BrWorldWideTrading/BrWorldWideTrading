import React, { useState, useRef, useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  RiMailLine,
  RiPhoneLine,
  RiWhatsappLine,
  RiMapPinLine,
  RiTimeLine,
  RiGlobalLine,
  RiSendPlaneLine,
  RiCheckboxCircleLine,
  RiShieldCheckLine,
  RiFileList3Line,
  RiShipLine,
  RiArrowRightLine,
  RiArrowDownSLine,
  RiBuilding2Line,
  RiErrorWarningLine,
} from "@remixicon/react";
import Footer from "../footer/footer";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// Update your verified contact details here
const CONTACT_INFO = {
  email: "info@brworldwidetrading.com",
  phoneDisplay: "+91 80970 76655",
  phoneDisplay2: "+91 74004 14500",
  phoneHref: "tel:+918097076655",
  phoneHref2: "tel:+917400414500",
  whatsappHref: "https://wa.me/918097076655",
  whatsappHref2: "https://wa.me/917400414500",
  officeLocation: "India • International Trade Desk",
  hours: "Mon – Sat, IST",
};

// Hero Background Media (Drop a local clip at public/contact-video.mp4 to override)
const CONTACT_HERO_POSTER =
  "https://images.pexels.com/photos/15674629/pexels-photo-15674629.jpeg?auto=compress&cs=tinysrgb&w=1920";

const CONTACT_HERO_VIDEOS = [
  "/contact-video.mp4",
  "https://videos.pexels.com/video-files/8344323/8344323-hd_1920_1080_30fps.mp4",
  "https://videos.pexels.com/video-files/9211525/9211525-hd_1920_1080_25fps.mp4",
];

const PRODUCT_OPTIONS = [
  "Coffee",
  "Brazilian Sugar",
  "Soybeans",
  "Corn (Yellow Maize)",
  "Beef & Poultry",
  "Crude Oil",
  "Indian Cotton & Textile Inputs",
  "Garments & Textiles",
  "Other Agricultural Commodities",
];

const INCOTERM_OPTIONS = ["FOB", "CIF", "CFR", "Ex-Works", "Not Sure Yet"];

const TRADE_FAQS = [
  {
    q: "What details help speed up a formal RFQ response?",
    a: "Include the target product and grade (e.g., ICUMSA 45 sugar, Shankar-6 cotton, or Arabica beans), estimated order volume, preferred Incoterms (FOB/CIF), and destination port. Clear specs allow our sourcing desk to confirm real-time mill availability faster.",
  },
  {
    q: "How are quality inspections handled before shipment?",
    a: "Independent third-party pre-shipment inspections (such as SGS or Intertek) and lab/HVI reports can be coordinated at the port of loading per the agreed contract terms.",
  },
  {
    q: "Can you supply both trial container loads and recurring contracts?",
    a: "Minimum order quantities vary by commodity—containerized goods like Indian cotton, garments, and coffee are commonly shipped in 20ft or 40ft FCL loads, while bulk sugar, grains, and energy parcels scale to vessel allocations.",
  },
  {
    q: "Do you handle export documentation and customs paperwork?",
    a: "Yes. Commercial invoices, packing lists, Bills of Lading, Certificates of Origin, and applicable phytosanitary, veterinary, or Halal certificates are prepared as part of standard export execution.",
  },
];

// Match incoming ?product= query strings cleanly to dropdown values
const resolveProductParam = (param) => {
  if (!param) return "";
  const lower = param.toLowerCase();
  const exact = PRODUCT_OPTIONS.find((opt) => opt.toLowerCase() === lower);
  if (exact) return exact;
  const partial = PRODUCT_OPTIONS.find(
    (opt) => opt.toLowerCase().includes(lower) || lower.includes(opt.toLowerCase())
  );
  return partial || "";
};

const Contact = () => {
  const [searchParams] = useSearchParams();
  const initialProduct = resolveProductParam(searchParams.get("product"));
  const initialRegion = searchParams.get("region") || "";

  const [inquiryType, setInquiryType] = useState("rfq");
  const [openFaq, setOpenFaq] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState(null);
  const [errors, setErrors] = useState({});

  const [formData, setFormData] = useState({
    fullName: "",
    company: "",
    email: "",
    phone: "",
    product: initialProduct,
    quantity: "",
    incoterm: "CIF",
    destinationPort: initialRegion,
    message: "",
  });

  const pageRef = useRef(null);
  const successRef = useRef(null);

  // Sync if user navigates with new query parameters while mounted
  useEffect(() => {
    const prod = resolveProductParam(searchParams.get("product"));
    const reg = searchParams.get("region") || "";
    if (prod || reg) {
      setInquiryType("rfq");
      setFormData((prev) => ({
        ...prev,
        product: prod || prev.product,
        destinationPort: reg || prev.destinationPort,
      }));
    }
  }, [searchParams]);

  // Animate success card when shown
  useEffect(() => {
    if (submittedRef && successRef.current) {
      gsap.fromTo(
        successRef.current,
        { y: 20, opacity: 0, scale: 0.98 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.55,
          ease: "power3.out",
          clearProps: "transform,opacity",
        }
      );
    }
  }, [submittedRef]);

  useGSAP(
    () => {
      // 1. Hero Entrance
      const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      heroTl
        .fromTo(
          ".contact-kicker",
          { x: -20, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.5, clearProps: "transform,opacity" }
        )
        .fromTo(
          ".contact-title",
          { y: 34, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7, clearProps: "transform,opacity" },
          "-=0.25"
        )
        .fromTo(
          ".contact-lead",
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, clearProps: "transform,opacity" },
          "-=0.35"
        )
        .fromTo(
          ".contact-hero-badge",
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

      // 2. Hero Parallax
      gsap.to(".contact-hero-bg", {
        yPercent: 12,
        scale: 1.08,
        ease: "none",
        scrollTrigger: {
          trigger: ".contact-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      // 3. Main Form & Sidebar Reveal
      gsap.fromTo(
        ".contact-form-panel",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".contact-main",
            start: "top 84%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".contact-info-card",
        { y: 26, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".contact-sidebar",
            start: "top 84%",
            once: true,
          },
        }
      );

      // 4. FAQ Section Reveal
      gsap.fromTo(
        ".faq-item",
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          stagger: 0.09,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".faq-list",
            start: "top 84%",
            once: true,
          },
        }
      );
    },
    { scope: pageRef }
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.fullName.trim()) {
      nextErrors.fullName = "Please enter your full name.";
    }
    if (!formData.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      nextErrors.email = "Please enter a valid business email.";
    }
    if (inquiryType === "rfq") {
      if (!formData.product) {
        nextErrors.product = "Select the product you want to source.";
      }
      if (!formData.destinationPort.trim()) {
        nextErrors.destinationPort = "Enter your destination port or country.";
      }
    }
    if (!formData.message.trim()) {
      nextErrors.message =
        inquiryType === "rfq"
          ? "Share your grade, packaging, or delivery requirements."
          : "Please enter your message.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Replace this simulated delay with your backend API, Formspree, or EmailJS call
    await new Promise((resolve) => setTimeout(resolve, 700));

    const refCode = `BR-${inquiryType.toUpperCase()}-${Math.floor(
      1000 + Math.random() * 9000
    )}`;
    setSubmittedRef(refCode);
    setIsSubmitting(false);
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setFormData({
      fullName: "",
      company: "",
      email: "",
      phone: "",
      product: "",
      quantity: "",
      incoterm: "CIF",
      destinationPort: "",
      message: "",
    });
    setErrors({});
  };

  const inputBaseClass = (hasError) =>
    `w-full rounded-xl border bg-slate-50/70 px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 transition-colors ${
      hasError
        ? "border-red-400 focus:border-red-500 focus:ring-red-200"
        : "border-slate-200 focus:border-[#0066CC] focus:ring-[#0066CC]/15"
    }`;

  return (
    <div ref={pageRef} className="overflow-x-hidden bg-white text-slate-900">
      {/* ==================== 1. FULL-BLEED VIDEO HERO ==================== */}
      <section className="contact-hero relative min-h-[58vh] lg:min-h-[64vh] flex items-center bg-[#051B4C] text-white overflow-hidden">
        <div className="contact-hero-bg absolute inset-0 w-full h-full">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={CONTACT_HERO_POSTER}
            className="w-full h-full object-cover object-center"
          >
            {CONTACT_HERO_VIDEOS.map((src) => (
              <source key={src} src={src} type="video/mp4" />
            ))}
          </video>
        </div>

        {/* Directional Navy Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#04183D]/95 via-[#051B4C]/85 to-[#051B4C]/50"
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

        <div className="relative z-10 max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-10 py-18 lg:py-24">
          <div className="max-w-3xl">
            <div className="contact-kicker flex items-center gap-3 mb-5">
              <span className="w-8 h-[2px] bg-[#48D9C5]" />
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-[#48D9C5]">
                Global Trade Desk
              </span>
            </div>

            <h1 className="contact-title text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.08]">
              Request a Quote or{" "}
              <span className="text-[#48D9C5]">Connect With Our Team.</span>
            </h1>

            <p className="contact-lead mt-5 text-base sm:text-lg text-slate-200/90 leading-relaxed max-w-2xl">
              Share your commodity specifications, target volume, and
              destination port. Our sourcing specialists respond promptly with
              current origin availability and commercial terms.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {[
                { icon: RiFileList3Line, text: "Formal FOB / CIF Quotations" },
                { icon: RiShieldCheckLine, text: "Verified Supplier Matching" },
                { icon: RiShipLine, text: "Multi-Port Logistics Desk" },
              ].map(({ icon: Icon, text }) => (
                <div
                  key={text}
                  className="contact-hero-badge inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-xs text-xs sm:text-sm font-medium text-slate-100"
                >
                  <Icon size={16} className="text-[#48D9C5]" />
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. RFQ FORM & TRADE DESK SIDEBAR ==================== */}
      <section className="contact-main py-16 sm:py-20 lg:py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Interactive RFQ / Inquiry Form */}
            <div className="contact-form-panel lg:col-span-7 xl:col-span-8 rounded-3xl bg-white border border-slate-200/90 p-6 sm:p-8 lg:p-10 shadow-xs">
              {/* Mode Toggle */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-7 border-b border-slate-100">
                <div>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#051B4C] tracking-tight">
                    {inquiryType === "rfq"
                      ? "Request for Quotation (RFQ)"
                      : "General Business Inquiry"}
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {inquiryType === "rfq"
                      ? "Provide cargo details for an accurate FOB or CIF commercial offer."
                      : "Questions about partnerships, supplier onboarding, or company details."}
                  </p>
                </div>

                <div
                  role="tablist"
                  aria-label="Inquiry mode"
                  className="inline-flex p-1 rounded-xl bg-slate-100 self-start shrink-0"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={inquiryType === "rfq"}
                    onClick={() => {
                      setInquiryType("rfq");
                      setErrors({});
                    }}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      inquiryType === "rfq"
                        ? "bg-[#051B4C] text-white shadow-xs"
                        : "text-slate-600 hover:text-[#051B4C]"
                    }`}
                  >
                    Request RFQ
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={inquiryType === "general"}
                    onClick={() => {
                      setInquiryType("general");
                      setErrors({});
                    }}
                    className={`px-4 py-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                      inquiryType === "general"
                        ? "bg-[#051B4C] text-white shadow-xs"
                        : "text-slate-600 hover:text-[#051B4C]"
                    }`}
                  >
                    General Inquiry
                  </button>
                </div>
              </div>

              {/* Submitted Receipt State */}
              {submittedRef ? (
                <div
                  ref={successRef}
                  className="rounded-2xl bg-slate-50 border border-[#1EA896]/40 p-7 sm:p-9 text-center space-y-5"
                >
                  <div className="w-16 h-16 mx-auto rounded-2xl bg-[#1EA896]/15 text-[#1EA896] flex items-center justify-center">
                    <RiCheckboxCircleLine size={36} />
                  </div>

                  <div className="space-y-2 max-w-md mx-auto">
                    <span className="inline-block px-3 py-1 rounded-full bg-[#051B4C] text-[#48D9C5] text-xs font-semibold tracking-wider">
                      Reference: {submittedRef}
                    </span>
                    <h3 className="text-2xl font-bold text-[#051B4C]">
                      Inquiry Received
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Thank you,{" "}
                      <span className="font-semibold text-slate-800">
                        {formData.fullName}
                      </span>
                      . Our trade desk has logged your{" "}
                      {inquiryType === "rfq" ? "RFQ" : "message"}
                      {formData.product ? ` for ${formData.product}` : ""} and
                      typically responds within one business day.
                    </p>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-3 rounded-sm bg-[#051B4C] hover:bg-[#0066CC] text-white text-sm font-semibold cursor-pointer transition-colors"
                    >
                      Submit Another Inquiry
                    </button>
                    <Link
                      to="/products"
                      className="px-6 py-3 rounded-sm border border-slate-300 text-slate-700 hover:bg-white text-sm font-semibold transition-colors"
                    >
                      Browse Products
                    </Link>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  {/* Contact Person Details */}
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="fullName"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                      >
                        Full Name <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="e.g. Rajesh Sharma"
                        className={inputBaseClass(errors.fullName)}
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <RiErrorWarningLine size={14} />
                          <span>{errors.fullName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="company"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                      >
                        Company / Organization
                      </label>
                      <input
                        id="company"
                        name="company"
                        type="text"
                        value={formData.company}
                        onChange={handleChange}
                        placeholder="e.g. Global Imports LLC"
                        className={inputBaseClass(false)}
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                      >
                        Business Email <span className="text-red-500">*</span>
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="name@company.com"
                        className={inputBaseClass(errors.email)}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                          <RiErrorWarningLine size={14} />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="phone"
                        className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                      >
                        Phone / WhatsApp
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="+91 / +971 / +44 ..."
                        className={inputBaseClass(false)}
                      />
                    </div>
                  </div>

                  {/* RFQ-Specific Cargo Fields */}
                  {inquiryType === "rfq" && (
                    <div className="pt-2 space-y-5 border-t border-slate-100">
                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="product"
                            className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                          >
                            Product Category{" "}
                            <span className="text-red-500">*</span>
                          </label>
                          <select
                            id="product"
                            name="product"
                            value={formData.product}
                            onChange={handleChange}
                            className={inputBaseClass(errors.product)}
                          >
                            <option value="">Select a commodity...</option>
                            {PRODUCT_OPTIONS.map((item) => (
                              <option key={item} value={item}>
                                {item}
                              </option>
                            ))}
                          </select>
                          {errors.product && (
                            <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                              <RiErrorWarningLine size={14} />
                              <span>{errors.product}</span>
                            </p>
                          )}
                        </div>

                        <div>
                          <label
                            htmlFor="quantity"
                            className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                          >
                            Estimated Volume / Quantity
                          </label>
                          <input
                            id="quantity"
                            name="quantity"
                            type="text"
                            value={formData.quantity}
                            onChange={handleChange}
                            placeholder="e.g. 2x 20ft FCL, 500 MT, 10,000 pcs"
                            className={inputBaseClass(false)}
                          />
                        </div>
                      </div>

                      <div className="grid sm:grid-cols-2 gap-5">
                        <div>
                          <label
                            htmlFor="destinationPort"
                            className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                          >
                            Destination Port / Country{" "}
                            <span className="text-red-500">*</span>
                          </label>
                          <input
                            id="destinationPort"
                            name="destinationPort"
                            type="text"
                            value={formData.destinationPort}
                            onChange={handleChange}
                            placeholder="e.g. Jebel Ali (UAE) / Rotterdam"
                            className={inputBaseClass(errors.destinationPort)}
                          />
                          {errors.destinationPort && (
                            <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                              <RiErrorWarningLine size={14} />
                              <span>{errors.destinationPort}</span>
                            </p>
                          )}
                        </div>

                        <div>
                          <span className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2">
                            Preferred Incoterms
                          </span>
                          <div className="flex flex-wrap gap-2">
                            {INCOTERM_OPTIONS.map((term) => {
                              const active = formData.incoterm === term;
                              return (
                                <button
                                  key={term}
                                  type="button"
                                  onClick={() =>
                                    setFormData((prev) => ({
                                      ...prev,
                                      incoterm: term,
                                    }))
                                  }
                                  className={`px-3.5 py-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                                    active
                                      ? "bg-[#051B4C] border-[#051B4C] text-white"
                                      : "bg-slate-50 border-slate-200 text-slate-700 hover:border-[#0066CC]/50"
                                  }`}
                                >
                                  {term}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Message / Specifications */}
                  <div>
                    <label
                      htmlFor="message"
                      className="block text-xs font-bold uppercase tracking-wider text-slate-600 mb-2"
                    >
                      {inquiryType === "rfq"
                        ? "Specifications, Packaging & Timeline"
                        : "Message"}{" "}
                      <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      placeholder={
                        inquiryType === "rfq"
                          ? "Specify target grade (e.g., ICUMSA 45, Shankar-6, Halal frozen cuts), packaging preference, inspection needs, and target shipping window..."
                          : "Tell us how BR Worldwide Trading can assist your business..."
                      }
                      className={inputBaseClass(errors.message)}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <RiErrorWarningLine size={14} />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  {/* Submit Row */}
                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <p className="text-xs text-slate-500">
                      Commercial details are kept strictly confidential for
                      sourcing and quotation review.
                    </p>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-sm bg-[#1EA896] hover:bg-[#189484] disabled:opacity-60 text-white text-sm font-semibold tracking-wide shadow-[0_10px_25px_-8px_rgba(30,168,150,0.65)] cursor-pointer transition-colors shrink-0"
                    >
                      <RiSendPlaneLine size={17} />
                      <span>
                        {isSubmitting
                          ? "Submitting..."
                          : inquiryType === "rfq"
                          ? "Submit Trade RFQ"
                          : "Send Message"}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Right: Direct Trade Desk Info Sidebar */}
            <aside className="contact-sidebar lg:col-span-5 xl:col-span-4 space-y-5">
              {/* Primary Navy Contact Card */}
              <div className="contact-info-card rounded-3xl bg-[#051B4C] text-white p-7 sm:p-8 shadow-[0_20px_50px_-18px_rgba(5,27,76,0.45)] relative overflow-hidden">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-16 -right-16 w-48 h-48 rounded-full bg-[#0066CC]/35 blur-[70px]"
                />

                <div className="relative space-y-6">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#48D9C5]">
                      Direct Channels
                    </p>
                    <h3 className="mt-1.5 text-2xl font-bold tracking-tight">
                      BR Worldwide Trading Desk
                    </h3>
                    <p className="mt-2 text-sm text-slate-300 leading-relaxed">
                      Prefer direct outreach? Connect with our export desk via
                      email, phone, or WhatsApp.
                    </p>
                  </div>

                  <div className="space-y-4 pt-2 border-t border-white/15">
                    <a
                      href={`mailto:${CONTACT_INFO.email}`}
                      className="flex items-start gap-3.5 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white/10 text-[#48D9C5] flex items-center justify-center shrink-0 group-hover:bg-[#1EA896] group-hover:text-white transition-colors">
                        <RiMailLine size={19} />
                      </div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Trade Desk Email
                        </p>
                        <p className="text-sm font-semibold text-white group-hover:text-[#48D9C5] transition-colors break-all">
                          {CONTACT_INFO.email}
                        </p>
                      </div>
                    </a>

                    <a
                      href={CONTACT_INFO.phoneHref}
                      className="flex items-start gap-3.5 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white/10 text-[#48D9C5] flex items-center justify-center shrink-0 group-hover:bg-[#1EA896] group-hover:text-white transition-colors">
                        <RiPhoneLine size={19} />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Phone Line
                        </p>
                        <p className="text-sm font-semibold text-white group-hover:text-[#48D9C5] transition-colors">
                          {CONTACT_INFO.phoneDisplay}
                        </p>
                      </div>
                    </a>

                    <a
                      href={CONTACT_INFO.phoneHref2}
                      className="flex items-start gap-3.5 group"
                    >
                      <div className="w-10 h-10 rounded-xl bg-white/10 text-[#48D9C5] flex items-center justify-center shrink-0 group-hover:bg-[#1EA896] group-hover:text-white transition-colors">
                        <RiPhoneLine size={19} />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Phone Line
                        </p>
                        <p className="text-sm font-semibold text-white group-hover:text-[#48D9C5] transition-colors">
                          {CONTACT_INFO.phoneDisplay2}
                        </p>
                      </div>
                    </a>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-white/10 text-[#48D9C5] flex items-center justify-center shrink-0">
                        <RiMapPinLine size={19} />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Operations Base
                        </p>
                        <p className="text-sm font-semibold text-white">
                          {CONTACT_INFO.officeLocation}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <div className="w-10 h-10 rounded-xl bg-white/10 text-[#48D9C5] flex items-center justify-center shrink-0">
                        <RiTimeLine size={19} />
                      </div>
                      <div>
                        <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                          Desk Hours
                        </p>
                        <p className="text-sm font-semibold text-white">
                          {CONTACT_INFO.hours}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Quick WhatsApp CTA */}
                  <a
                    href={CONTACT_INFO.whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2.5 px-5 py-3.5 rounded-xl bg-[#1EA896] hover:bg-[#189484] text-white text-sm font-semibold transition-colors"
                  >
                    <RiWhatsappLine size={19} />
                    <span>Message on WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* Indian Cotton & Origin Producers Note */}
              <div className="contact-info-card rounded-2xl bg-white border border-slate-200/90 p-6 shadow-xs space-y-3">
                <div className="flex items-center gap-2.5 text-[#051B4C]">
                  <div className="w-9 h-9 rounded-lg bg-[#0066CC]/10 text-[#0066CC] flex items-center justify-center">
                    <RiBuilding2Line size={19} />
                  </div>
                  <h4 className="text-base font-bold">
                    Supplier or Mill Partner?
                  </h4>
                </div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  We continuously expand our verified producer base—especially
                  across Indian cotton ginners, spinning mills, and agricultural
                  exporters. Select{" "}
                  <span className="font-semibold text-[#051B4C]">
                    General Inquiry
                  </span>{" "}
                  to introduce your facility.
                </p>
              </div>

              {/* Trade Readiness Checklist */}
              <div className="contact-info-card rounded-2xl bg-white border border-slate-200/90 p-6 shadow-xs space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#0066CC]">
                  <RiGlobalLine size={15} />
                  <span>What Happens Next</span>
                </div>
                <ol className="space-y-2.5 text-sm text-slate-600">
                  <li className="flex items-start gap-2.5">
                    <span className="font-bold text-[#1EA896]">01.</span>
                    <span>Specification and volume review by our trade desk.</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-bold text-[#1EA896]">02.</span>
                    <span>
                      Origin supplier allocation check &amp; freight rate
                      confirmation.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="font-bold text-[#1EA896]">03.</span>
                    <span>
                      Formal commercial quotation issued on your preferred
                      Incoterms.
                    </span>
                  </li>
                </ol>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ==================== 3. TRADE DESK FAQ ==================== */}
      <section className="py-16 lg:py-24 bg-white border-t border-slate-200/75">
        <div className="max-w-4xl mx-auto px-5 sm:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#1EA896] mb-2.5">
              Common Questions
            </p>
            <h2 className="text-3xl sm:text-4xl font-bold text-[#051B4C] tracking-tight">
              RFQ &amp; Export Process FAQs
            </h2>
          </div>

          <div className="faq-list space-y-3.5">
            {TRADE_FAQS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className={`faq-item rounded-2xl border transition-colors ${
                    isOpen
                      ? "border-[#1EA896]/50 bg-slate-50/70"
                      : "border-slate-200 bg-white hover:border-slate-300"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer"
                  >
                    <span className="text-base font-bold text-[#051B4C]">
                      {item.q}
                    </span>
                    <RiArrowDownSLine
                      size={22}
                      className={`text-[#0066CC] shrink-0 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-10 text-center">
            <Link
              to="/network"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#051B4C] hover:text-[#1EA896] transition-colors group"
            >
              <span>Explore Our Active Global Shipping Corridors</span>
              <RiArrowRightLine
                size={17}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </div>
      </section>
      <Footer />
    </div>
  );
};

export default Contact;