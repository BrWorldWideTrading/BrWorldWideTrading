import React, { useRef } from "react";
import { Link } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  RiGlobalLine,
  RiMailLine,
  RiPhoneLine,
  RiMapPinLine,
  RiTimeLine,
  RiArrowRightUpLine,
  RiArrowUpLine,
  RiWhatsappLine,
  RiLinkedinFill,
  RiInstagramLine,
  RiAnchorLine,
} from "@remixicon/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const QUICK_LINKS = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Products", path: "/products" },
  { name: "Global Network", path: "/network" },
  { name: "Contact / RFQ", path: "/contact" },
];

const EXPORT_LINKS = [
  { name: "Coffee", path: "/contact?product=Coffee" },
  { name: "ICUMSA 45 Sugar", path: "/contact?product=Brazilian%20Sugar" },
  { name: "Soybeans", path: "/contact?product=Soybeans" },
  { name: "Corn (Yellow Maize)", path: "/contact?product=Corn%20(Yellow%20Maize)" },
  { name: "Beef & Poultry", path: "/contact?product=Beef%20%26%20Poultry" },
  { name: "Crude Oil", path: "/contact?product=Crude%20Oil" },
  {
    name: "Indian Cotton & Textiles",
    path: "/contact?product=Indian%20Cotton%20%26%20Textile%20Inputs",
  },
];

// Update with your verified company channels
const FOOTER_CONTACT = {
  email: "info@brworldwidetrading.com",
  phoneDisplay: "+91 80970 76655",
  phoneHref: "tel:+918097076655",
  whatsappHref: "https://wa.me/918097076655",
  phoneDisplay2: "+91 74004 14500",
  phoneHref2: "tel:+917400414500",
  whatsappHref2: "https://wa.me/917400414500",
  linkedinHref: "https://linkedin.com",
  instagramHref: "https://instagram.com",
  location: "India • International Trade Desk",
  hours: "Mon – Sat, IST",
};

const Footer = () => {
  const footerRef = useRef(null);
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useGSAP(
    () => {
      gsap.fromTo(
        ".footer-col",
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 92%",
            once: true,
          },
        }
      );

      gsap.fromTo(
        ".footer-bottom",
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          delay: 0.2,
          ease: "power2.out",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: footerRef.current,
            start: "top 95%",
            once: true,
          },
        }
      );
    },
    { scope: footerRef }
  );

  return (
    <footer
      ref={footerRef}
      className="relative bg-[#041436] text-slate-300 overflow-hidden"
    >
      {/* Top Gradient Accent Bar */}
      <div
        aria-hidden="true"
        className="h-1 w-full bg-gradient-to-r from-[#051B4C] via-[#1EA896] to-[#0066CC]"
      />

      {/* Subtle Background Grid & Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.28) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.28) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#0066CC]/20 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#1EA896]/15 blur-[110px]"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 pt-16 pb-10">
        {/* Main 4-Column Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Column 1: Brand & Logo */}
          <div className="footer-col sm:col-span-2 lg:col-span-4 space-y-5">
            <Link
              to="/"
              className="inline-block rounded-2xl bg-white px-4 py-2.5 shadow-lg group focus:outline-none"
            >
              <div className="h-16 sm:h-[72px] overflow-hidden flex items-center">
                <img
                  src="/logo.jpeg"
                  alt="BR Worldwide Trading — Global Trade, Connecting Markets"
                  className="h-full w-auto object-contain mix-blend-multiply scale-[1.26] transition-transform duration-300 group-hover:scale-[1.31]"
                />
              </div>
            </Link>

            <p className="text-sm text-slate-300/90 leading-relaxed max-w-sm">
              International sourcing and commodity trading connecting verified
              producers across Brazil, India, and global hubs with commercial
              buyers worldwide.
            </p>

            {/* Trade Terms Pill Strip */}
            <div className="flex flex-wrap gap-2 pt-1">
              {["FOB", "CIF", "CFR", "FCL / Bulk"].map((term) => (
                <span
                  key={term}
                  className="px-2.5 py-1 rounded-md bg-white/[0.06] border border-white/10 text-[11px] font-semibold tracking-wider text-[#48D9C5]"
                >
                  {term}
                </span>
              ))}
            </div>

            {/* Social / Messaging Links */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={FOOTER_CONTACT.whatsappHref}
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
                className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/10 text-slate-200 hover:bg-[#1EA896] hover:border-[#1EA896] hover:text-white flex items-center justify-center transition-colors duration-200"
              >
                <RiWhatsappLine size={19} />
              </a>
              <a
                href={FOOTER_CONTACT.linkedinHref}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/10 text-slate-200 hover:bg-[#0066CC] hover:border-[#0066CC] hover:text-white flex items-center justify-center transition-colors duration-200"
              >
                <RiLinkedinFill size={19} />
              </a>
              <a
                href={FOOTER_CONTACT.instagramHref}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/10 text-slate-200 hover:bg-[#0066CC] hover:border-[#0066CC] hover:text-white flex items-center justify-center transition-colors duration-200"
              >
                <RiInstagramLine size={19} />
              </a>
              <a
                href={`mailto:${FOOTER_CONTACT.email}`}
                aria-label="Email Trade Desk"
                className="w-10 h-10 rounded-xl bg-white/[0.07] border border-white/10 text-slate-200 hover:bg-[#1EA896] hover:border-[#1EA896] hover:text-white flex items-center justify-center transition-colors duration-200"
              >
                <RiMailLine size={19} />
              </a>
            </div>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="footer-col lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#48D9C5] mb-5">
              Company
            </h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="inline-flex items-center gap-1.5 text-sm text-slate-300 hover:text-white transition-colors group"
                  >
                    <span>{link.name}</span>
                    <RiArrowRightUpLine
                      size={14}
                      className="opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 text-[#48D9C5] transition-all duration-200"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Major Exports & Sourcing */}
          <div className="footer-col lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#48D9C5] mb-5">
              Major Exports
            </h3>
            <ul className="space-y-2.5">
              {EXPORT_LINKS.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="inline-flex items-center gap-2 text-sm text-slate-300 hover:text-white transition-colors group"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#1EA896]/70 group-hover:bg-[#48D9C5] transition-colors" />
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Global Trade Desk Contact */}
          <div className="footer-col sm:col-span-2 lg:col-span-3 space-y-5">
            <h3 className="text-xs font-bold uppercase tracking-[0.22em] text-[#48D9C5]">
              Global Trade Desk
            </h3>

            <ul className="space-y-3.5 text-sm">
              <li>
                <a
                  href={`mailto:${FOOTER_CONTACT.email}`}
                  className="flex items-start gap-3 text-slate-300 hover:text-white transition-colors"
                >
                  <RiMailLine
                    size={18}
                    className="text-[#48D9C5] shrink-0 mt-0.5"
                  />
                  <span className="break-all">{FOOTER_CONTACT.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={FOOTER_CONTACT.phoneHref}
                  className="flex items-start gap-3 text-slate-300 hover:text-white transition-colors"
                >
                  <RiPhoneLine
                    size={18}
                    className="text-[#48D9C5] shrink-0 mt-0.5"
                  />
                  <span>{FOOTER_CONTACT.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={FOOTER_CONTACT.phoneHref2}
                  className="flex items-start gap-3 text-slate-300 hover:text-white transition-colors"
                >
                  <RiPhoneLine
                    size={18}
                    className="text-[#48D9C5] shrink-0 mt-0.5"
                  />
                  <span>{FOOTER_CONTACT.phoneDisplay2}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-slate-300">
                <RiMapPinLine
                  size={18}
                  className="text-[#48D9C5] shrink-0 mt-0.5"
                />
                <span>{FOOTER_CONTACT.location}</span>
              </li>
              <li className="flex items-start gap-3 text-slate-300">
                <RiTimeLine
                  size={18}
                  className="text-[#48D9C5] shrink-0 mt-0.5"
                />
                <span>{FOOTER_CONTACT.hours}</span>
              </li>
            </ul>

            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-5 py-3 rounded-sm bg-[#1EA896] hover:bg-[#189484] text-white text-xs sm:text-sm font-semibold tracking-wide transition-colors duration-200 group"
            >
              <span>Request Trade RFQ</span>
              <RiArrowRightUpLine
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>

        {/* Bottom Copyright & Utility Row */}
        <div className="footer-bottom pt-7 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-x-4 gap-y-2">
            <span>
              © {currentYear} BR Worldwide Trading. All rights reserved.
            </span>
            <span className="hidden sm:inline text-white/20">|</span>
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <RiGlobalLine size={14} className="text-[#48D9C5]" />
              <span className="uppercase tracking-[0.16em] text-[11px]">
                Global Trade • Connecting Markets
              </span>
            </span>
          </div>

          <div className="flex items-center gap-5">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-slate-400">
              <RiAnchorLine size={14} className="text-[#48D9C5]" />
              <span>Brazil • India • Global Ports</span>
            </span>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-slate-200 hover:text-white font-semibold cursor-pointer transition-colors"
            >
              <span>Top</span>
              <RiArrowUpLine size={15} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;