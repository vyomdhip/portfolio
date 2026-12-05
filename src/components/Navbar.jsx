import { useState, useEffect, useRef } from "react";
import { personalInfo } from "../data/portfolioData";

const SECTION_IDS = ["home", "about", "skills", "process", "projects", "contact"];

// ── Navigation bar ──────────────────────────────────────────
// Fixed top bar with scroll-aware styling, #section hash sync & mobile drawer.
export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(() => window.scrollY > 50);
  const [activeSection, setActiveSection] = useState(() => {
    const initial = window.location.hash.replace("#", "").toLowerCase();
    return SECTION_IDS.includes(initial) ? initial : "home";
  });

  // Temporarily locks scroll-spy updates while smooth-scrolling to a clicked link
  const navLockRef = useRef({ target: null, timer: null });

  // Track scroll position for navbar backdrop and #section URL hash sync
  useEffect(() => {
    let rafId = null;

    const clearNavLock = () => {
      if (navLockRef.current.timer) {
        clearTimeout(navLockRef.current.timer);
      }
      navLockRef.current = { target: null, timer: null };
    };

    const lockNavigation = (target, timeoutMs = 1500) => {
      clearNavLock();
      navLockRef.current.target = target;
      navLockRef.current.timer = setTimeout(clearNavLock, timeoutMs);
    };

    const getVisibleSection = () => {
      // If scrolled to the very bottom, activate the final section
      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 4;
      if (atBottom) {
        return SECTION_IDS[SECTION_IDS.length - 1];
      }

      const triggerY = window.innerHeight * 0.35;
      let current = SECTION_IDS[0];

      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= triggerY) {
          current = id;
        }
      }
      return current;
    };

    const updateOnScroll = () => {
      rafId = null;
      setIsScrolled(window.scrollY > 50);

      const current = getVisibleSection();
      const lockedTarget = navLockRef.current.target;

      if (lockedTarget) {
        if (current === lockedTarget) {
          clearNavLock();
        } else {
          return;
        }
      }

      setActiveSection(current);

      const nextHash = `#${current}`;
      if (window.location.hash !== nextHash) {
        window.history.replaceState(null, "", nextHash);
      }
    };

    const handleScroll = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(updateOnScroll);
      }
    };

    const handleHashChange = () => {
      const target = window.location.hash.replace("#", "").toLowerCase();
      if (!SECTION_IDS.includes(target)) return;

      lockNavigation(target);
      setActiveSection(target);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("scrollend", clearNavLock, { passive: true });
    window.addEventListener("hashchange", handleHashChange);
    window.addEventListener("wheel", clearNavLock, { passive: true });
    window.addEventListener("touchstart", clearNavLock, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("scrollend", clearNavLock);
      window.removeEventListener("hashchange", handleHashChange);
      window.removeEventListener("wheel", clearNavLock);
      window.removeEventListener("touchstart", clearNavLock);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      clearNavLock();
    };
  }, []);

  const navLinks = ["Home", "About", "Skills", "Projects", "Contact"];

  const hireMeMailto = `mailto:${personalInfo.emails.primary}?subject=Hiring Inquiry – Portfolio&body=Hello ${personalInfo.name},%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,`;

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isOpen
          ? "bg-[#ff2a2a] py-4"
          : isScrolled
            ? "bg-black/75 backdrop-blur-md shadow-lg shadow-black/20 py-4"
            : "bg-transparent py-4 md:py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-16 flex justify-between items-center">
        {/* ── Logo ── */}
        <div className="md:flex-1 flex items-center">
          <a href="#home" className="text-white text-2xl font-black whitespace-nowrap">
            {personalInfo.brandName}
            <span className="text-red-500">.</span>
          </a>
        </div>

        {/* ── Desktop links (centre) ── */}
        <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
          {navLinks.map((link) => {
            const targetId = link.toLowerCase();
            const isActive = activeSection === targetId;

            return (
              <a
                key={link}
                href={`#${targetId}`}
                aria-current={isActive ? "location" : undefined}
                className={`group relative font-medium whitespace-nowrap transition-colors ${
                  isActive ? "text-white" : "text-white/80 hover:text-white"
                }`}
              >
                {link}
                {/* animated underline */}
                <span
                  className={`absolute -bottom-1 left-0 h-0.5 transition-all duration-300 ${
                    isScrolled ? "bg-red-500" : "bg-white"
                  } ${isActive ? "w-full" : "w-0 group-hover:w-full"}`}
                />
              </a>
            );
          })}
        </div>

        {/* ── Hire Me pill (desktop) ── */}
        <div className="hidden md:flex md:flex-1 justify-end">
          <a
            href={hireMeMailto}
            className="px-6 py-2 rounded-full bg-white/10 border border-white/20 text-white font-semibold whitespace-nowrap backdrop-blur-md hover:bg-white/20 hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] transition-all duration-300"
          >
            Hire Me
          </a>
        </div>

        {/* ── Hamburger button (mobile) ── */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-white focus:outline-none"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
        >
          {isOpen ? (
            // X icon
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          ) : (
            // Hamburger icon
            <svg
              className="w-7 h-7"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          )}
        </button>
      </div>

      {/* ── Mobile dropdown ── */}
      <div
        className={`md:hidden absolute top-full left-0 w-full bg-[#ff2a2a] shadow-2xl overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-6 pt-2 flex flex-col">
          {navLinks.map((link) => {
            const targetId = link.toLowerCase();
            const isActive = activeSection === targetId;

            return (
              <a
                key={link}
                href={`#${targetId}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => setIsOpen(false)}
                className={`font-bold text-lg py-3 border-b border-white/20 transition-colors ${
                  isActive ? "text-black" : "text-white hover:text-black"
                }`}
              >
                {link}
              </a>
            );
          })}

          {/* Full-width Hire Me button */}
          <a
            href={hireMeMailto}
            className="mt-4 block w-full text-center py-3 rounded-full bg-white text-red-500 font-bold text-lg hover:bg-gray-100 transition-colors"
          >
            Hire Me
          </a>
        </div>
      </div>
    </nav>
  );
}
