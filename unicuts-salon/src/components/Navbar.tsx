"use client";

import { useEffect, useRef, useState } from "react";
import {
  NAV_LINKS,
  SERVICES,
  SITE_INFO,
  type ServiceItem,
} from "@/data/salonData";
import {
  ArrowRightIcon,
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  ScissorsIcon,
} from "./Icons";

interface NavbarProps {
  onBookClick: (service?: ServiceItem) => void;
}

const ROW_HEIGHT_PX = 56; // Matches .nimbus-droplet height (3.5rem)

export default function Navbar({ onBookClick }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [hoveredServiceIdx, setHoveredServiceIdx] = useState<number | null>(null);

  const dropdownRef = useRef<HTMLLIElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLElement | null>>([]);
  const closeTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileOpen(false);
        setServicesOpen((wasOpen) => {
          if (wasOpen) triggerRef.current?.focus();
          return false;
        });
        setHoveredServiceIdx(null);
      }
    };
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
        setHoveredServiceIdx(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("touchstart", handleClickOutside, { passive: true });
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("touchstart", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  useEffect(() => {
    return () => {
      if (closeTimeoutRef.current !== null) {
        window.clearTimeout(closeTimeoutRef.current);
      }
    };
  }, []);

  const openServicesMenu = () => {
    if (closeTimeoutRef.current !== null) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setServicesOpen(true);
  };

  const scheduleCloseServicesMenu = () => {
    closeTimeoutRef.current = window.setTimeout(() => {
      setServicesOpen(false);
      setHoveredServiceIdx(null);
    }, 150);
  };

  const focusMenuItem = (index: number) => {
    const total = SERVICES.length + 1; // 6 services + "View All Services" link
    const normalized = ((index % total) + total) % total;
    if (normalized < SERVICES.length) {
      setHoveredServiceIdx(normalized);
    } else {
      setHoveredServiceIdx(null);
    }
    itemRefs.current[normalized]?.focus();
  };

  const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openServicesMenu();
      requestAnimationFrame(() => focusMenuItem(0));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      openServicesMenu();
      requestAnimationFrame(() => focusMenuItem(SERVICES.length));
    }
  };

  const handleMenuKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = itemRefs.current.findIndex(
      (el) => el === document.activeElement
    );
    if (event.key === "ArrowDown") {
      event.preventDefault();
      focusMenuItem(currentIndex + 1);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      focusMenuItem(currentIndex - 1);
    } else if (event.key === "Home") {
      event.preventDefault();
      focusMenuItem(0);
    } else if (event.key === "End") {
      event.preventDefault();
      focusMenuItem(SERVICES.length);
    } else if (event.key === "Tab") {
      setServicesOpen(false);
      setHoveredServiceIdx(null);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/*
       * Main navigation Optical Liquid Glass lives on a sibling background layer so
       * <header> does NOT create a Backdrop Root that clips the Services dropdown's
       * own refraction. Heavy SVG displacement stays desktop-only via CSS media query.
       */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 overflow-hidden transition-all duration-500 ${
          scrolled || mobileOpen ? "glass-nav-scrolled" : "glass-nav"
        }`}
      >
        {(scrolled || mobileOpen) && (
          <div className="nimbus-nav__refract opacity-60" />
        )}
      </div>
      <nav
        aria-label="Primary navigation"
        className="relative z-10 mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10"
      >
        {/* Brand mark */}
        <a
          href="#home"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          onClick={() => {
            setMobileOpen(false);
            setServicesOpen(false);
          }}
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/55 bg-obsidian-soft/80 text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-obsidian">
            <ScissorsIcon className="h-4 w-4" />
          </span>
          <span className="flex flex-col leading-none">
            <span className="font-serif text-2xl font-semibold tracking-wide text-cream">
              {SITE_INFO.brandName}
            </span>
            <span className="mt-0.5 text-[10px] font-medium uppercase tracking-[0.34em] text-gold">
              {SITE_INFO.brandSuffix}
            </span>
          </span>
        </a>

        {/* Desktop navigation */}
        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => {
            if (link.label === "Services") {
              return (
                <li
                  key={link.href}
                  ref={dropdownRef}
                  className="relative"
                  onMouseEnter={openServicesMenu}
                  onMouseLeave={scheduleCloseServicesMenu}
                >
                  <button
                    ref={triggerRef}
                    type="button"
                    aria-haspopup="menu"
                    aria-expanded={servicesOpen}
                    onClick={() => setServicesOpen((prev) => !prev)}
                    onKeyDown={handleTriggerKeyDown}
                    className={`relative inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium uppercase tracking-[0.18em] transition-colors duration-300 after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-300 ${
                      servicesOpen
                        ? "text-gold after:w-full"
                        : "text-cream/85 hover:text-gold after:w-0 hover:after:w-full"
                    }`}
                  >
                    <span>Services</span>
                    <ChevronDownIcon
                      className={`h-3.5 w-3.5 transition-transform duration-300 ${
                        servicesOpen ? "rotate-180 text-gold" : "text-cream/70"
                      }`}
                    />
                  </button>

                  {/* Optical Liquid Glass Services Dropdown (.nimbus-nav 3-layer stack) */}
                  {servicesOpen && (
                    <div className="animate-dropdown-reveal absolute left-1/2 top-[calc(100%+1rem)] w-[22rem] -translate-x-1/2">
                      <div
                        role="menu"
                        aria-label="Services menu"
                        onKeyDown={handleMenuKeyDown}
                        className="nimbus-nav rounded-2xl"
                      >
                        {/* Layer 1: SVG #nimbus-refract + non-Chromium/mobile blur fallback */}
                        <div className="nimbus-nav__refract" aria-hidden="true" />
                        {/* Layer 2: Calibrated tint + subtle specular inset rim lighting */}
                        <div className="nimbus-nav__tint" aria-hidden="true" />
                        {/* Layer 3: Interactive menu content + glossy droplet indicator */}
                        <div className="nimbus-nav__content p-2">
                          <div
                            className="relative"
                            onMouseLeave={() => setHoveredServiceIdx(null)}
                          >
                            {/* Glossy droplet sliding behind hovered/focused row */}
                            <div
                              aria-hidden="true"
                              className="nimbus-droplet"
                              style={{
                                opacity: hoveredServiceIdx === null ? 0 : 1,
                                transform: `translateY(${(hoveredServiceIdx ?? 0) * ROW_HEIGHT_PX}px)`,
                              }}
                            />

                            {SERVICES.map((service, idx) => (
                              <button
                                key={service.id}
                                ref={(el) => {
                                  itemRefs.current[idx] = el;
                                }}
                                type="button"
                                role="menuitem"
                                onMouseEnter={() => setHoveredServiceIdx(idx)}
                                onFocus={() => setHoveredServiceIdx(idx)}
                                onClick={() => {
                                  setServicesOpen(false);
                                  setHoveredServiceIdx(null);
                                  onBookClick(service);
                                }}
                                className="relative z-10 flex h-14 w-full cursor-pointer items-center justify-between gap-3 rounded-xl px-4 text-left transition-colors duration-200 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold/60"
                              >
                                <div className="min-w-0">
                                  <p className="truncate font-serif text-lg leading-tight text-cream">
                                    {service.title}
                                  </p>
                                  <p className="text-[10px] uppercase tracking-[0.16em] text-sand/90">
                                    {service.category}
                                  </p>
                                </div>
                                <span className="glass-chip shrink-0 rounded-full px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-gold-light">
                                  Enquire
                                </span>
                              </button>
                            ))}
                          </div>

                          <div className="mt-2 border-t border-cream/10 pt-2">
                            <a
                              ref={(el) => {
                                itemRefs.current[SERVICES.length] = el;
                              }}
                              href="#services"
                              role="menuitem"
                              onFocus={() => setHoveredServiceIdx(null)}
                              onClick={() => {
                                setServicesOpen(false);
                                setHoveredServiceIdx(null);
                              }}
                              className="glass-tinted group flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light transition-all duration-300 hover:brightness-110 focus:outline-none focus-visible:ring-1 focus-visible:ring-gold"
                            >
                              <span>View All Services</span>
                              <ArrowRightIcon className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                            </a>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </li>
              );
            }

            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="relative text-xs font-medium uppercase tracking-[0.18em] text-cream/85 transition-colors duration-300 hover:text-gold after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-gold after:transition-all after:duration-300 hover:after:w-full"
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop CTA + Mobile hamburger */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => onBookClick()}
            className="btn-cta-gold hidden cursor-pointer rounded-full border border-gold bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-obsidian hover:bg-gold-light lg:inline-flex"
          >
            Book Appointment
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-gold/35 bg-obsidian-soft/75 text-cream transition-colors duration-300 hover:border-gold hover:text-gold lg:hidden"
          >
            {mobileOpen ? <CloseIcon className="h-5 w-5" /> : <MenuIcon className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile slide-down drawer styled with lightweight Tiered Frosted Glass */}
      <div
        id="mobile-menu"
        className={`relative z-10 mx-3 overflow-hidden rounded-2xl transition-all duration-400 lg:hidden ${
          mobileOpen
            ? "glass-panel mb-3 max-h-[calc(100vh-5.75rem)] overflow-y-auto opacity-100"
            : "pointer-events-none max-h-0 border-0 opacity-0"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-col px-6 py-6">
          <ul className="flex flex-col divide-y divide-gold/15">
            {NAV_LINKS.map((link) => {
              if (link.label === "Services") {
                return (
                  <li key={link.href}>
                    <button
                      type="button"
                      aria-expanded={mobileServicesOpen}
                      onClick={() => setMobileServicesOpen((prev) => !prev)}
                      className="flex w-full cursor-pointer items-center justify-between py-4 font-serif text-2xl text-cream transition-colors duration-200 hover:text-gold"
                    >
                      <span>Services</span>
                      <ChevronDownIcon
                        className={`h-5 w-5 text-gold/80 transition-transform duration-300 ${
                          mobileServicesOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    {mobileServicesOpen && (
                      <div className="mb-3 space-y-1.5 pb-2">
                        {SERVICES.map((service) => (
                          <button
                            key={service.id}
                            type="button"
                            onClick={() => {
                              setMobileOpen(false);
                              setMobileServicesOpen(false);
                              onBookClick(service);
                            }}
                            className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-cream/8"
                          >
                            <span className="text-sm text-cream/90">
                              {service.title}
                            </span>
                            <span className="glass-chip rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.12em] text-gold-light">
                              Enquire
                            </span>
                          </button>
                        ))}
                        <a
                          href="#services"
                          onClick={() => {
                            setMobileOpen(false);
                            setMobileServicesOpen(false);
                          }}
                          className="glass-tinted mt-2 flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-gold-light"
                        >
                          <span>View Full Menu</span>
                          <ArrowRightIcon className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    )}
                  </li>
                );
              }

              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-4 font-serif text-2xl text-cream transition-colors duration-200 hover:text-gold"
                  >
                    <span>{link.label}</span>
                    <span className="text-sm text-gold/70" aria-hidden="true">
                      →
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onBookClick();
            }}
            className="btn-cta-gold mt-6 w-full cursor-pointer rounded-full bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-obsidian hover:bg-gold-light"
          >
            Book Appointment
          </button>
        </div>
      </div>
    </header>
  );
}
