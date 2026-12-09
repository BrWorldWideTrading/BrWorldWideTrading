import React, { useState, useRef, useEffect } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import {
  RiMenu3Line,
  RiCloseLine,
  RiArrowRightUpLine,
  RiGlobalLine,
  RiMailLine,
  RiPhoneLine,
} from "@remixicon/react";

gsap.registerPlugin(useGSAP);

const NAV_LINKS = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Products", path: "/products" },
  { name: "Global Network", path: "/network" },
  { name: "Contact", path: "/contact" },
];

const Navbar = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const containerRef = useRef(null);
  const mobileOverlayRef = useRef(null);
  const mobileDrawerRef = useRef(null);
  const mobileTimeline = useRef(null);

  const { pathname } = useLocation();

  // Close mobile menu automatically on route change
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Detect scroll for glassmorphic shadow & utility bar collapse
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock body scroll when mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // GSAP entrance & mobile drawer timeline
  useGSAP(
    () => {
      const introTl = gsap.timeline({ defaults: { ease: "power3.out" } });

      introTl
        .fromTo(
          ".nav-utility",
          { y: -24, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, clearProps: "transform,opacity" }
        )
        .fromTo(
          ".nav-logo",
          { y: -16, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, clearProps: "transform,opacity" },
          "-=0.25"
        )
        .fromTo(
          ".nav-item",
          { y: -14, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.07,
            clearProps: "transform,opacity",
          },
          "-=0.35"
        )
        .fromTo(
          ".nav-cta",
          { scale: 0.92, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.45,
            clearProps: "transform,opacity",
          },
          "-=0.3"
        );

      gsap.set(mobileOverlayRef.current, { autoAlpha: 0 });
      gsap.set(mobileDrawerRef.current, { xPercent: 100 });

      mobileTimeline.current = gsap
        .timeline({ paused: true, defaults: { ease: "expo.out" } })
        .to(mobileOverlayRef.current, {
          autoAlpha: 1,
          duration: 0.3,
          ease: "power2.out",
        })
        .to(
          mobileDrawerRef.current,
          {
            xPercent: 0,
            duration: 0.55,
          },
          "<"
        )
        .fromTo(
          ".mobile-link",
          { x: 32, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.4,
            stagger: 0.06,
            ease: "power3.out",
          },
          "-=0.32"
        )
        .fromTo(
          ".mobile-footer",
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.35,
            ease: "power2.out",
          },
          "-=0.2"
        );
    },
    { scope: containerRef }
  );

  // Play or reverse mobile drawer timeline when state changes
  useEffect(() => {
    if (!mobileTimeline.current) return;
    if (isOpen) {
      mobileTimeline.current.play();
    } else {
      mobileTimeline.current.reverse();
    }
  }, [isOpen]);

  return (
    <div ref={containerRef} className="min-h-screen flex flex-col bg-slate-50">
      <header className="sticky top-0 z-50 w-full">
        {/* Top Navy Utility Strip — smoothly collapses on scroll */}
        <div
          className={`nav-utility hidden md:block bg-[#051B4C] text-slate-200 text-xs tracking-wide transition-[max-height,opacity] duration-300 overflow-hidden ${
            isScrolled ? "max-h-0 opacity-0" : "max-h-10 opacity-100"
          }`}
        >
          <div className="max-w-7xl mx-auto px-6 h-9 flex items-center justify-between">
            <div className="flex items-center gap-2 font-medium text-sky-300">
              <RiGlobalLine size={14} />
              <span className="uppercase tracking-[0.18em] text-[11px]">
                Global Trade • Connecting Markets
              </span>
            </div>

            <div className="flex items-center gap-6 text-slate-300">
              <a
                href="mailto:info@brworldwidetrading.com"
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <RiMailLine size={14} className="text-sky-400" />
                <span>info@brworldwidetrading.com</span>
              </a>
              <a
                href="tel:+918097076655"
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <RiPhoneLine size={14} className="text-sky-400" />
                <span>+91 80970 76655</span>
              </a>
              <a
                href="tel:+917400414500"
                className="flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <RiPhoneLine size={14} className="text-sky-400" />
                <span>+91 74004 14500</span>
              </a>
            </div>
          </div>
        </div>

        {/* Main Navigation Bar */}
        <nav
          aria-label="Main Navigation"
          className={`transition-[background-color,box-shadow,padding] duration-300 border-b ${
            isScrolled
              ? "bg-white/95 backdrop-blur-xl border-slate-200/80 shadow-[0_10px_30px_-10px_rgba(5,27,76,0.12)] py-1.5"
              : "bg-white border-slate-100 py-2"
          }`}
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-6">
            {/* Brand Logo — overflow-hidden + scale trims the white margin */}
            <Link
              to="/"
              className="nav-logo flex items-center group shrink-0 focus:outline-none"
            >
              <div
                className={`overflow-hidden flex items-center transition-[height] duration-300 ${
                  isScrolled
                    ? "h-14 sm:h-16 lg:h-[72px]"
                    : "h-16 sm:h-20 lg:h-[88px]"
                }`}
              >
                <img
                  src="/logo.jpeg"
                  alt="BR Worldwide Trading — Global Trade, Connecting Markets"
                  className="h-full w-auto object-contain mix-blend-multiply scale-[1.28] transition-transform duration-300 group-hover:scale-[1.33]"
                />
              </div>
            </Link>

            {/* Desktop Links */}
            <ul className="hidden lg:flex items-center gap-2">
              {NAV_LINKS.map((link) => (
                <li key={link.path} className="nav-item">
                  <NavLink
                    to={link.path}
                    end={link.path === "/"}
                    className={({ isActive }) =>
                      `relative px-4 py-2 text-[15px] font-semibold tracking-wide transition-colors duration-200 group ${
                        isActive
                          ? "text-[#0066CC]"
                          : "text-[#051B4C]/85 hover:text-[#051B4C]"
                      }`
                    }
                  >
                    {({ isActive }) => (
                      <>
                        <span>{link.name}</span>
                        <span
                          className={`absolute left-4 right-4 bottom-0.5 h-[2px] rounded-full bg-gradient-to-r from-[#051B4C] to-[#0077E6] origin-left transition-transform duration-300 ease-out ${
                            isActive
                              ? "scale-x-100"
                              : "scale-x-0 group-hover:scale-x-100"
                          }`}
                        />
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </ul>

            {/* Desktop CTA + Mobile Toggle */}
            <div className="flex items-center gap-3 shrink-0">
              <Link
                to="/contact"
                className="nav-cta hidden sm:inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#051B4C] text-white text-sm font-semibold tracking-wide shadow-sm hover:bg-[#0066CC] hover:shadow-[0_8px_20px_-6px_rgba(0,102,204,0.55)] transition-colors duration-300 group"
              >
                <span>Get a Quote</span>
                <RiArrowRightUpLine
                  size={17}
                  className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>

              <button
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label={isOpen ? "Close menu" : "Open menu"}
                aria-expanded={isOpen}
                className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl border border-slate-200 text-[#051B4C] hover:bg-slate-100 active:scale-95 transition-colors"
              >
                {isOpen ? <RiCloseLine size={24} /> : <RiMenu3Line size={24} />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Backdrop Overlay */}
        <div
          ref={mobileOverlayRef}
          onClick={() => setIsOpen(false)}
          className="lg:hidden fixed inset-0 z-40 bg-[#051B4C]/45 backdrop-blur-sm"
        />

        {/* Mobile Slide-Over Drawer */}
        <aside
          ref={mobileDrawerRef}
          className="lg:hidden fixed top-0 right-0 z-50 h-dvh w-[84%] max-w-sm bg-white shadow-2xl flex flex-col justify-between p-6"
        >
          <div>
            {/* Drawer Header */}
            <div className="flex items-center justify-between pb-5 border-b border-slate-100">
              <div className="h-16 overflow-hidden flex items-center">
                <img
                  src="/logo.jpeg"
                  alt="BR Worldwide Trading"
                  className="h-full w-auto object-contain mix-blend-multiply scale-[1.28]"
                />
              </div>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close menu"
                className="w-10 h-10 rounded-xl bg-slate-100 text-[#051B4C] flex items-center justify-center hover:bg-slate-200 transition-colors"
              >
                <RiCloseLine size={22} />
              </button>
            </div>

            {/* Drawer Navigation Links */}
            <ul className="mt-6 flex flex-col gap-1">
              {NAV_LINKS.map((link) => (
                <li key={link.path} className="mobile-link">
                  <NavLink
                    to={link.path}
                    end={link.path === "/"}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-semibold transition-colors ${
                        isActive
                          ? "bg-[#0066CC]/10 text-[#0066CC]"
                          : "text-[#051B4C] hover:bg-slate-100"
                      }`
                    }
                  >
                    <span>{link.name}</span>
                    <RiArrowRightUpLine size={18} className="opacity-60" />
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          {/* Drawer Footer CTA & Contact */}
          <div className="mobile-footer pt-6 border-t border-slate-100 space-y-4">
            <Link
              to="/contact"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-gradient-to-r from-[#051B4C] to-[#0066CC] text-white text-sm font-semibold shadow-md"
            >
              <span>Request Trade Quote</span>
              <RiArrowRightUpLine size={18} />
            </Link>
            <div className="text-xs text-slate-500 flex items-center justify-center gap-2">
              <RiGlobalLine size={14} className="text-[#0066CC]" />
              <span className="uppercase tracking-widest">
                Global Trade • Connecting Markets
              </span>
            </div>
          </div>
        </aside>
      </header>

      {/* Page Content */}
      <main className="flex-1">{children}</main>
    </div>
  );
};

export default Navbar;