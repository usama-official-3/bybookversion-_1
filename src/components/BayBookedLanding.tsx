import React, { useEffect, useId, useRef, useState } from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useInView,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowRight,
  Bot,
  Calendar,
  CalendarCheck,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Menu,
  Mic,
  MicOff,
  Minus,
  Moon,
  Pause,
  Phone,
  PhoneCall,
  PhoneOff,
  Play,
  Plus,
  RotateCcw,
  Smile,
  Sparkles,
  Star,
  Sun,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

const IMAGES = {
  heroBay: "/src/assets/images/hero_auto_bay_1796922933414.jpg",
  receptionist: "/src/assets/images/ai_receptionist_portrait_1796922933575.jpg",
  mechanicBay: "/src/assets/images/mechanic_service_bay_1796922934650.jpg",
  customerMike: "/src/assets/images/customer_testimonial_mike_1796922934566.jpg",
  bottomCoupe: "/src/assets/images/bottom_blue_coupe_1796922933527.jpg",
  shopManager: "/src/assets/images/shop_owner_avatar_1796922935055.jpg",
} as const;

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

function SafeImage({ src, alt, className = "", fallbackLabel }: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-slate-900 via-blue-950 to-indigo-950 text-blue-100 p-4 text-center ${className}`}
      >
        <PhoneCall className="w-7 h-7 text-sky-400 mb-2" />
        <span className="text-xs font-semibold tracking-tight opacity-90">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

function BrandLogo({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const isDark = variant === "dark";
  const uid = useId().replace(/:/g, "");
  const outerId = `shieldOuter-${uid}`;
  const innerId = `shieldInner-${uid}`;
  const orbitId = `orbitRing-${uid}`;

  return (
    <a
      href="#"
      className="flex items-center gap-2 sm:gap-2.5 group whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 rounded-lg"
    >
      <svg
        width="36"
        height="36"
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-200 group-hover:scale-105 shrink-0 drop-shadow-[0_2px_10px_rgba(37,99,235,0.45)]"
      >
        <defs>
          <linearGradient
            id={outerId}
            x1="10"
            y1="6"
            x2="38"
            y2="42"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#60A5FA" />
            <stop offset="48%" stopColor="#2563EB" />
            <stop offset="100%" stopColor="#1D4ED8" />
          </linearGradient>
          <linearGradient
            id={innerId}
            x1="24"
            y1="9"
            x2="24"
            y2="39"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#1E3A8A" />
            <stop offset="100%" stopColor="#0F172A" />
          </linearGradient>
          <linearGradient
            id={orbitId}
            x1="4"
            y1="20"
            x2="44"
            y2="30"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#E0F2FE" />
            <stop offset="50%" stopColor="#38BDF8" />
            <stop offset="100%" stopColor="#2563EB" />
          </linearGradient>
        </defs>

        {/* Shield Body */}
        <path
          d="M24 5.5L39 11.2V22.8C39 32.3 32.5 39.8 24 42.8C15.5 39.8 9 32.3 9 22.8V11.2L24 5.5Z"
          fill={`url(#${outerId})`}
        />
        <path
          d="M24 8.8L35.8 13.3V22.5C35.8 30.1 30.6 36.2 24 38.8C17.4 36.2 12.2 30.1 12.2 22.5V13.3L24 8.8Z"
          fill={`url(#${innerId})`}
        />

        {/* Glossy Checkmark */}
        <path
          d="M17.5 23.8L22 28.3L31.5 18.2"
          stroke="#60A5FA"
          strokeWidth="3.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 23.8L22 28.3L31.5 18.2"
          stroke="#E0F2FE"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Orbital Swoosh */}
        <path
          d="M6.5 22.5C3.8 27.5 11.2 34.4 23.5 35.6C35.8 36.8 44.6 31.6 42.2 25.4"
          stroke={`url(#${orbitId})`}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>

      <span
        className={`text-[18px] sm:text-[21px] font-extrabold tracking-tight ${
          isDark ? "text-white" : "text-[#0F1B33]"
        }`}
      >
        BayBooked
        <span className="text-[#3B82F6]">AI</span>
        <sup className="ml-0.5 text-[10px] font-bold text-[#3B82F6] -top-2 relative">
          &reg;
        </sup>
      </span>
    </a>
  );
}

function LiveWaveform({
  barsCount = 26,
  active = true,
}: {
  barsCount?: number;
  active?: boolean;
}) {
  const pattern = [
    0.22, 0.44, 0.68, 0.34, 0.88, 0.52, 0.98, 0.72, 0.38, 0.92, 0.64, 1.0,
    0.48, 0.84, 0.34, 0.94, 0.58, 0.78, 0.42, 0.7, 0.3, 0.62, 0.88, 0.46,
    0.72, 0.36, 0.54, 0.24,
  ];
  const bars = pattern.slice(0, barsCount);

  return (
    <div
      aria-hidden="true"
      className="flex items-center gap-[3px] sm:gap-[3.5px] h-10"
    >
      {bars.map((peak, i) => (
        <motion.span
          key={i}
          className="w-[3px] h-8 origin-center rounded-full bg-gradient-to-t from-sky-500 via-cyan-300 to-white shadow-[0_0_10px_rgba(56,189,248,0.8)]"
          animate={
            active
              ? {
                  scaleY: [peak * 0.25, peak, peak * 0.38],
                  opacity: [0.55, 1, 0.7],
                }
              : { scaleY: 0.18, opacity: 0.35 }
          }
          transition={
            active
              ? {
                  duration: 0.75 + (i % 5) * 0.12,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: i * 0.035,
                }
              : { duration: 0.2 }
          }
        />
      ))}
    </div>
  );
}

function AnimatedCounter({
  prefix = "",
  target,
  suffix = "",
}: {
  prefix?: string;
  target: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [count, setCount] = useState(target);
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!inView || hasAnimated.current) return;
    hasAnimated.current = true;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      setCount(target);
      return;
    }

    let start = 0;
    const duration = 1100;
    const stepTime = 20;
    const increment = target / (duration / stepTime);

    setCount(0);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {count}
      {suffix}
    </span>
  );
}

function SectionHeading({
  eyebrow,
  titleStart,
  titleHighlight,
  subtitle,
}: {
  eyebrow: string;
  titleStart: string;
  titleHighlight?: string;
  subtitle?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="text-center max-w-3xl mx-auto px-2"
    >
      <div className="flex items-center justify-center gap-3 mb-2">
        <span className="h-[1px] w-8 sm:w-20 bg-gradient-to-r from-transparent to-[#7AA2DF]" />
        <span className="text-[11px] sm:text-xs font-bold tracking-[0.2em] uppercase text-[#415982]">
          {eyebrow}
        </span>
        <span className="h-[1px] w-8 sm:w-20 bg-gradient-to-l from-transparent to-[#7AA2DF]" />
      </div>
      <h2 className="section-title font-extrabold tracking-tight text-[#0B1528]">
        {titleStart}{" "}
        {titleHighlight && (
          <span className="bg-gradient-to-r from-[#1D6BFF] via-[#3B82F6] to-[#6366F1] bg-clip-text text-transparent">
            {titleHighlight}
          </span>
        )}
      </h2>
      {subtitle && (
        <p className="mt-2.5 text-sm sm:text-base lg:text-[17px] text-[#475569] max-w-2xl mx-auto leading-relaxed">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

const TESTIMONIALS = [
  {
    quote:
      "BayBookedAI has been a game-changer for our shop. We're getting more bookings and never missing a call!",
    name: "Mike Reynolds",
    role: "Owner, Prime Auto Repair",
    avatar: IMAGES.customerMike,
  },
  {
    quote:
      "Before BayBookedAI, we lost 6–8 brake and diagnostic calls a week while our bays were busy. Now every caller gets booked right away.",
    name: "Mark Gallagher",
    role: "Service Manager, Apex Precision Motors",
    avatar: IMAGES.shopManager,
  },
  {
    quote:
      "Customers constantly compliment how natural our AI receptionist sounds. It books appointments straight onto our calendar 24/7.",
    name: "Sarah Jenkins",
    role: "Founder, Metro Garage & Tire",
    avatar: IMAGES.receptionist,
  },
  {
    quote:
      "Setup took less than five minutes and our service bays have stayed booked solid through every season.",
    name: "David Carter",
    role: "Director, Precision Auto Care",
    avatar: IMAGES.customerMike,
  },
  {
    quote:
      "Best investment our garage made this year. Zero missed after-hours calls and happier repeat customers.",
    name: "Carlos Mendez",
    role: "Owner, Summit Tire & Brake",
    avatar: IMAGES.shopManager,
  },
];

const FAQS = [
  {
    q: "Is BayBookedAI easy to set up?",
    a: "Yes! Forward your existing shop phone number or connect a dedicated line in under 5 minutes. Zero coding or hardware changes required.",
  },
  {
    q: "Can it handle multiple calls at once?",
    a: "Absolutely. Unlike a single front-desk line, BayBookedAI answers unlimited concurrent calls simultaneously with zero hold times.",
  },
  {
    q: "Do you offer support?",
    a: "Yes, we provide 24/7 live onboarding and dedicated auto-shop specialists to configure your service bays, pricing, and calendar sync.",
  },
  {
    q: "Does it sync with our shop calendar?",
    a: "Appointments booked by BayBookedAI flow directly into your calendar with vehicle year, make, model, and service notes.",
  },
];

const SIMULATION_LINES = [
  {
    speaker: "BayBookedAI",
    text: "Thanks for calling Prime Auto Repair. Are you looking to book a service appointment or check on a vehicle?",
  },
  {
    speaker: "Caller",
    text: "My brakes have been squeaking on my 2021 Accord. Do you have anything open tomorrow morning?",
  },
  {
    speaker: "BayBookedAI",
    text: "We have 9:00 AM and 10:30 AM open tomorrow for a full brake inspection. Which time works best for you?",
  },
  {
    speaker: "Caller",
    text: "9:00 AM works great.",
  },
  {
    speaker: "BayBookedAI",
    text: "Booked for 9:00 AM tomorrow. I just texted your confirmation and shop directions. See you then!",
  },
];

const DEMO_STORAGE_KEY = "baybooked_demo_request";

interface SavedDemoRequest {
  shopName: string;
  email: string;
  phone: string;
  submittedAt: string;
}

export default function BayBookedLanding() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [ambientBright, setAmbientBright] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [activeTestimonial, setActiveTestimonial] = useState(0);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [showAllFaqs, setShowAllFaqs] = useState(false);
  const resourcesRef = useRef<HTMLDivElement>(null);

  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  // Interactive Phone Mockup State
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaker, setIsSpeaker] = useState(true);
  const [callActive, setCallActive] = useState(true);
  const [callSeconds, setCallSeconds] = useState(14);

  // Simulation Modal Playback State
  const [simPlaying, setSimPlaying] = useState(true);
  const [simStep, setSimStep] = useState(1);

  // Demo Form State + Validation + localStorage Persistence
  const [shopName, setShopName] = useState("");
  const [workEmail, setWorkEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [formError, setFormError] = useState<string | null>(null);
  const [savedRequest, setSavedRequest] = useState<SavedDemoRequest | null>(
    () => {
      if (typeof window === "undefined") return null;
      try {
        const raw = window.localStorage.getItem(DEMO_STORAGE_KEY);
        return raw ? (JSON.parse(raw) as SavedDemoRequest) : null;
      } catch {
        return null;
      }
    }
  );

  const { scrollY, scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });
  const phoneParallax = useTransform(scrollY, [0, 700], [0, -22]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        resourcesRef.current &&
        !resourcesRef.current.contains(e.target as Node)
      ) {
        setResourcesOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setResourcesOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!callActive) return;
    const id = setInterval(() => {
      setCallSeconds((s) => (s >= 59 ? 0 : s + 1));
    }, 1000);
    return () => clearInterval(id);
  }, [callActive]);

  useEffect(() => {
    const id = setInterval(() => {
      setActiveTestimonial((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!videoModalOpen || !simPlaying) return;
    const id = setInterval(() => {
      setSimStep((prev) =>
        prev >= SIMULATION_LINES.length ? 1 : prev + 1
      );
    }, 2200);
    return () => clearInterval(id);
  }, [videoModalOpen, simPlaying]);

  const handleDemoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedShop = shopName.trim();
    const trimmedEmail = workEmail.trim();
    const digitsOnly = phoneNumber.replace(/\D/g, "");

    if (trimmedShop.length < 2) {
      setFormError("Please enter your auto shop name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError("Please enter a valid work email address.");
      return;
    }
    if (digitsOnly.length < 7) {
      setFormError("Please enter a valid phone number (at least 7 digits).");
      return;
    }

    setFormError(null);
    const payload: SavedDemoRequest = {
      shopName: trimmedShop,
      email: trimmedEmail,
      phone: phoneNumber.trim(),
      submittedAt: new Date().toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
    };

    try {
      window.localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota issues
    }
    setSavedRequest(payload);
  };

  const resetSavedDemo = () => {
    try {
      window.localStorage.removeItem(DEMO_STORAGE_KEY);
    } catch {
      // Ignore
    }
    setSavedRequest(null);
    setShopName("");
    setWorkEmail("");
    setPhoneNumber("");
    setFormError(null);
  };

  const visibleFaqs = showAllFaqs ? FAQS : FAQS.slice(0, 3);
  const formattedTimer = `00:${String(callSeconds).padStart(2, "0")}`;

  return (
    <MotionConfig reducedMotion="user">
      <div
        className={`relative min-h-screen overflow-hidden text-[#0B1528] transition-colors duration-500 ${
          ambientBright ? "" : "bg-slate-200/35"
        }`}
      >
        {/* Thin Scroll Progress Hairline */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: smoothProgress }}
          className="fixed top-0 left-0 right-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-[#38BDF8] via-[#1D6BFF] to-[#7C3AED]"
        />

        {/* Soft Luminous Background Glows */}
        <div
          aria-hidden="true"
          className={`pointer-events-none fixed inset-0 -z-20 overflow-hidden transition-opacity duration-500 ${
            ambientBright ? "opacity-100" : "opacity-50"
          }`}
        >
          <div className="absolute -top-40 -left-40 h-[560px] w-[560px] rounded-full bg-sky-300/25 blur-[130px]" />
          <div className="absolute top-[36%] -right-44 h-[620px] w-[620px] rounded-full bg-indigo-300/20 blur-[135px]" />
          <div className="absolute -bottom-32 left-1/4 h-[520px] w-[720px] rounded-full bg-blue-300/25 blur-[135px]" />
        </div>

        {/* ================================================================== */}
        {/*                        1. DARK NAVY NAVBAR                         */}
        {/* ================================================================== */}
        <header
          className={`sticky top-0 z-50 w-full transition-all duration-300 border-b border-white/[0.08] ${
            scrolled
              ? "bg-[#09101E]/95 backdrop-blur-xl shadow-[0_10px_30px_-10px_rgba(3,8,20,0.65)]"
              : "bg-[#0B1220]/98 backdrop-blur-md"
          }`}
        >
          <div className="bay-container">
            <motion.div
              initial={{ y: -8, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-16 sm:h-[70px] items-center justify-between gap-4"
            >
              {/* Brand */}
              <BrandLogo variant="dark" />

              {/* Center Links */}
              <nav
                aria-label="Primary"
                className="hidden lg:flex items-center gap-6 xl:gap-8"
              >
                <a
                  href="#how-it-works"
                  className="text-[13.5px] lg:text-sm font-semibold text-slate-200 hover:text-white transition-colors whitespace-nowrap shrink-0 rounded-md py-1 focus-visible:outline-2 focus-visible:outline-blue-400"
                >
                  How It Works
                </a>
                <a
                  href="#benefits"
                  className="text-[13.5px] lg:text-sm font-semibold text-slate-200 hover:text-white transition-colors whitespace-nowrap shrink-0 rounded-md py-1 focus-visible:outline-2 focus-visible:outline-blue-400"
                >
                  Features
                </a>
                <button
                  type="button"
                  onClick={() => setDemoModalOpen(true)}
                  className="text-[13.5px] lg:text-sm font-semibold text-slate-200 hover:text-white transition-colors whitespace-nowrap shrink-0 rounded-md py-1 focus-visible:outline-2 focus-visible:outline-blue-400"
                >
                  Pricing
                </button>

                <div ref={resourcesRef} className="relative">
                  <button
                    type="button"
                    onClick={() => setResourcesOpen((v) => !v)}
                    aria-expanded={resourcesOpen}
                    className="inline-flex items-center gap-1 text-[13.5px] lg:text-sm font-semibold text-slate-200 hover:text-white transition-colors whitespace-nowrap shrink-0 rounded-md py-1 focus-visible:outline-2 focus-visible:outline-blue-400"
                  >
                    <span>Resources</span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 ${
                        resourcesOpen ? "rotate-180 text-white" : ""
                      }`}
                    />
                  </button>

                  <AnimatePresence>
                    {resourcesOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 8 }}
                        transition={{ duration: 0.16 }}
                        className="absolute left-0 top-full mt-3 w-52 rounded-2xl bg-[#0F192D]/98 backdrop-blur-xl border border-white/15 p-2 shadow-2xl z-50"
                      >
                        <a
                          href="#testimonials"
                          onClick={() => setResourcesOpen(false)}
                          className="block rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
                        >
                          Shop Testimonials
                        </a>
                        <a
                          href="#faq"
                          onClick={() => setResourcesOpen(false)}
                          className="block rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
                        >
                          FAQ &amp; Setup Guide
                        </a>
                        <button
                          type="button"
                          onClick={() => {
                            setResourcesOpen(false);
                            setSimStep(1);
                            setSimPlaying(true);
                            setVideoModalOpen(true);
                          }}
                          className="w-full text-left rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-200 hover:bg-white/10 hover:text-white transition-colors"
                        >
                          Live AI Call Simulation
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </nav>

              {/* Right Utility & Action Pills */}
              <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
                <button
                  type="button"
                  onClick={() => setAmbientBright((v) => !v)}
                  aria-label={
                    ambientBright
                      ? "Switch to calm glow mode"
                      : "Switch to bright mode"
                  }
                  title="Toggle ambient brightness"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-300 hover:text-white hover:bg-white/[0.08] transition-colors focus-visible:outline-2 focus-visible:outline-blue-400"
                >
                  {ambientBright ? (
                    <Sun className="w-[18px] h-[18px]" />
                  ) : (
                    <Moon className="w-[18px] h-[18px]" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSimStep(1);
                    setSimPlaying(true);
                    setVideoModalOpen(true);
                  }}
                  className="hidden sm:inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.03] hover:bg-white/[0.1] hover:border-white/40 px-5 py-2 text-[13.5px] font-semibold text-white transition-all whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-blue-400"
                >
                  Watch Demo
                </button>

                <button
                  type="button"
                  onClick={() => setDemoModalOpen(true)}
                  className="hidden sm:inline-flex items-center justify-center rounded-full bg-gradient-to-r from-[#7C5CFF] via-[#5E72FF] to-[#3B82F6] hover:brightness-110 px-5 sm:px-6 py-2 text-[13.5px] font-semibold text-white shadow-[0_6px_22px_-4px_rgba(99,102,241,0.55)] transition-all hover:-translate-y-0.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
                >
                  Book a Demo
                </button>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen((v) => !v)}
                  aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
                  aria-expanded={mobileMenuOpen}
                  className="lg:hidden inline-flex items-center justify-center rounded-xl min-h-[44px] min-w-[44px] text-white border border-white/15 bg-white/[0.05] hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-blue-400"
                >
                  {mobileMenuOpen ? (
                    <X className="w-5 h-5" />
                  ) : (
                    <Menu className="w-5 h-5" />
                  )}
                </button>
              </div>
            </motion.div>

            {/* Mobile Drawer */}
            <AnimatePresence>
              {mobileMenuOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="lg:hidden pb-4"
                >
                  <div className="rounded-2xl bg-[#101A2F] border border-white/10 p-3 flex flex-col gap-1 text-sm font-semibold text-slate-200 shadow-2xl">
                    {[
                      { label: "How It Works", href: "#how-it-works" },
                      { label: "Features", href: "#benefits" },
                      { label: "Testimonials", href: "#testimonials" },
                      { label: "FAQ", href: "#faq" },
                    ].map((link) => (
                      <a
                        key={link.label}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className="rounded-xl px-3.5 py-2.5 min-h-[44px] flex items-center hover:bg-white/[0.08] hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    ))}
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        setDemoModalOpen(true);
                      }}
                      className="rounded-xl px-3.5 py-2.5 min-h-[44px] flex items-center text-left hover:bg-white/[0.08] hover:text-white transition-colors"
                    >
                      Pricing
                    </button>

                    <div className="mt-2 pt-2 border-t border-white/10 grid grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setSimStep(1);
                          setSimPlaying(true);
                          setVideoModalOpen(true);
                        }}
                        className="min-h-[44px] rounded-full border border-white/25 bg-white/[0.04] text-white text-xs font-semibold px-4 py-2"
                      >
                        Watch Demo
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setMobileMenuOpen(false);
                          setDemoModalOpen(true);
                        }}
                        className="min-h-[44px] rounded-full bg-gradient-to-r from-[#7C5CFF] to-[#3B82F6] text-white text-xs font-semibold px-4 py-2"
                      >
                        Book a Demo
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </header>

        <main>
          {/* ================================================================ */}
          {/*                         2. HERO SECTION                          */}
          {/* ================================================================ */}
          <section className="relative pt-6 sm:pt-10 lg:pt-12 pb-16 lg:pb-24 overflow-hidden">
            {/* Desktop Clean Right-Side Automotive Backdrop with Feathered Top/Left Sky Wash */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:block absolute inset-y-0 right-0 w-[64%] -z-10 overflow-hidden"
            >
              <SafeImage
                src={IMAGES.heroBay}
                alt="Luxury auto repair shop bay with silver sports coupe"
                className="h-full w-full object-cover object-[55%_65%] scale-[1.03]"
              />
              {/* Bright Sky Top Fade so navbar & upper area stay airy & bright */}
              <div className="absolute inset-x-0 top-0 h-[34%] bg-gradient-to-b from-[#DCEBFF] via-[#E4EEFF]/80 to-transparent" />
              {/* Left Seamless Frost Blend into Copy Column */}
              <div className="absolute inset-y-0 left-0 w-[56%] bg-gradient-to-r from-[#E6F0FF] via-[#E6F0FF]/88 to-transparent" />
              {/* Bottom Wave Fade */}
              <div className="absolute inset-x-0 bottom-0 h-[28%] bg-gradient-to-t from-[#EFF5FF] via-[#EFF5FF]/65 to-transparent" />
            </div>

            <div className="bay-container">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-4">
                {/* LEFT HERO COPY */}
                <div className="lg:col-span-6 space-y-5 sm:space-y-6">
                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                    className="inline-flex items-center gap-2 rounded-full bg-white/85 backdrop-blur-md border border-white px-3.5 py-1.5 text-xs sm:text-[13px] font-semibold text-[#1E293B] shadow-sm"
                  >
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-amber-400/20">
                      <Star
                        className="w-3.5 h-3.5 fill-amber-400 text-amber-500"
                        aria-hidden="true"
                      />
                    </span>
                    <span>AI Receptionist for Auto Repair Shops</span>
                  </motion.div>

                  <motion.h1
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.06 }}
                    className="hero-title font-extrabold tracking-tight text-[#0B1528]"
                  >
                    Never Miss Another
                    <br />
                    <span className="text-[#146EF5]">Customer </span>
                    <span className="relative inline-block bg-gradient-to-r from-[#2563EB] via-[#4F46E5] to-[#7C3AED] bg-clip-text text-transparent">
                      Call
                      <svg
                        viewBox="0 0 120 12"
                        fill="none"
                        aria-hidden="true"
                        className="absolute -bottom-1.5 left-0 w-full h-2.5"
                        preserveAspectRatio="none"
                      >
                        <motion.path
                          d="M3 8.5C35 2.5 85 2.5 117 7.5"
                          stroke="url(#callUnderline)"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          initial={{ pathLength: 0 }}
                          animate={{ pathLength: 1 }}
                          transition={{ duration: 0.7, delay: 0.45 }}
                        />
                        <defs>
                          <linearGradient
                            id="callUnderline"
                            x1="0"
                            y1="0"
                            x2="120"
                            y2="0"
                          >
                            <stop offset="0%" stopColor="#38BDF8" />
                            <stop offset="100%" stopColor="#7C3AED" />
                          </linearGradient>
                        </defs>
                      </svg>
                    </span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.12 }}
                    className="text-[15px] sm:text-[17px] lg:text-[18px] text-[#334155] max-w-lg leading-relaxed font-medium"
                  >
                    Our AI receptionist answers calls, books appointments, and
                    collects customer info 24/7 — so you never lose another
                    customer.
                  </motion.p>

                  {/* Primary + Secondary CTAs */}
                  <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.18 }}
                    className="flex flex-wrap items-center gap-3.5 sm:gap-5 pt-1"
                  >
                    <button
                      type="button"
                      onClick={() => setDemoModalOpen(true)}
                      className="group relative overflow-hidden inline-flex items-center justify-center gap-2.5 rounded-full btn-ai-gradient min-h-[48px] px-6 sm:px-7 py-3.5 text-sm sm:text-[15px] font-bold text-white shadow-xl shadow-indigo-600/30 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <span className="relative z-10">Create Your AI Agent</span>
                      <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setSimStep(1);
                        setSimPlaying(true);
                        setVideoModalOpen(true);
                      }}
                      className="group inline-flex items-center gap-3 rounded-full min-h-[48px] pr-3 py-1.5 text-sm sm:text-[15px] font-bold text-[#0B1528] hover:text-[#1D6BFF] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/95 border border-blue-200 shadow-md text-[#1D6BFF] group-hover:scale-105 transition-transform">
                        <Play className="w-4 h-4 fill-[#1D6BFF] ml-0.5" />
                      </span>
                      <span>Watch Demo</span>
                    </button>
                  </motion.div>

                  {/* Social Proof */}
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.24 }}
                    className="flex flex-wrap items-center gap-3.5 pt-2"
                  >
                    <div className="flex -space-x-2.5" aria-hidden="true">
                      <SafeImage
                        src={IMAGES.customerMike}
                        alt="Shop owner"
                        className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover ring-2 ring-white shadow-md"
                      />
                      <SafeImage
                        src={IMAGES.shopManager}
                        alt="Service manager"
                        className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover ring-2 ring-white shadow-md"
                      />
                      <SafeImage
                        src={IMAGES.receptionist}
                        alt="Front desk specialist"
                        className="h-9 w-9 sm:h-10 sm:w-10 rounded-full object-cover ring-2 ring-white shadow-md"
                      />
                      <div className="flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#1D6BFF] to-[#4F46E5] text-white text-[11px] font-bold ring-2 ring-white shadow-md tabular-nums">
                        500+
                      </div>
                    </div>
                    <div className="text-xs sm:text-[13px] leading-snug text-[#334155]">
                      <p className="font-bold text-[#0B1528]">
                        Trusted by 500+ Auto Shops
                      </p>
                      <p className="text-[#475569]">Across the USA</p>
                    </div>
                  </motion.div>
                </div>

                {/* RIGHT HERO COMPOSITION */}
                <motion.div
                  style={{ y: phoneParallax }}
                  className="lg:col-span-6 relative rounded-3xl lg:rounded-none overflow-hidden lg:overflow-visible bg-slate-900/5 lg:bg-transparent p-5 sm:p-8 lg:p-0 border border-white/80 lg:border-0 shadow-xl lg:shadow-none min-h-[420px] sm:min-h-[470px] flex flex-col items-center lg:items-end justify-center"
                >
                  {/* Mobile/Tablet Contained Car Backdrop (Cleanly framed only inside this stage on <1024px) */}
                  <div
                    aria-hidden="true"
                    className="lg:hidden absolute inset-0 -z-10 overflow-hidden rounded-3xl"
                  >
                    <SafeImage
                      src={IMAGES.heroBay}
                      alt="Auto repair bay"
                      className="h-full w-full object-cover object-center opacity-85"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-900/25 to-slate-950/45" />
                  </div>

                  {/* AUTO REPAIR Badge */}
                  <div
                    aria-hidden="true"
                    className="hidden sm:inline-flex items-center lg:absolute lg:top-0 lg:right-36 mb-4 lg:mb-0 px-4 py-1 rounded-md bg-slate-900/80 text-white/95 text-[11px] font-extrabold tracking-[0.2em] backdrop-blur-md border border-white/25 shadow-lg"
                  >
                    AUTO REPAIR
                  </div>

                  {/* Incoming Call Pill + Live Spectrum Waveform */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.16 }}
                    className="relative lg:absolute lg:-left-10 xl:-left-2 lg:top-16 z-20 flex flex-col items-center lg:items-start mb-6 lg:mb-0"
                  >
                    <motion.div
                      animate={{ y: [0, -6, 0] }}
                      transition={{
                        duration: 4.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="flex items-center gap-3 rounded-2xl bg-slate-900/80 backdrop-blur-xl border border-cyan-300/45 px-4 py-2.5 shadow-2xl shadow-blue-950/40"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-sky-400 to-blue-600 text-white shadow-lg shadow-blue-500/40 shrink-0">
                        <PhoneCall className="w-4 h-4" />
                      </span>
                      <div className="text-white">
                        <p className="text-xs sm:text-sm font-bold tracking-tight">
                          {callActive ? "Incoming Call..." : "Call Completed"}
                        </p>
                        <p className="text-[11px] sm:text-xs font-mono tabular-nums text-cyan-200">
                          (213) 555-0123
                        </p>
                      </div>
                    </motion.div>

                    <div className="mt-2.5 px-2.5 py-1 rounded-xl bg-slate-950/45 backdrop-blur-sm border border-cyan-400/20 shadow-[0_0_20px_rgba(56,189,248,0.35)]">
                      <LiveWaveform
                        barsCount={24}
                        active={callActive && !isMuted}
                      />
                    </div>
                  </motion.div>

                  {/* 3D Tilted Smartphone */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.94, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.65, delay: 0.2 }}
                    className="relative z-10 lg:mr-3 xl:mr-6"
                  >
                    {/* Orbiting Cyan Light Ring */}
                    <svg
                      viewBox="0 0 400 400"
                      aria-hidden="true"
                      className="pointer-events-none hidden sm:block absolute -inset-12 w-[calc(100%+6rem)] h-[calc(100%+6rem)] opacity-90"
                    >
                      <motion.ellipse
                        cx="200"
                        cy="245"
                        rx="172"
                        ry="58"
                        transform="rotate(-14 200 245)"
                        stroke="url(#swooshGrad)"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        fill="none"
                        animate={{ opacity: [0.55, 1, 0.55] }}
                        transition={{
                          duration: 3.8,
                          repeat: Infinity,
                          ease: "easeInOut",
                        }}
                      />
                      <defs>
                        <linearGradient
                          id="swooshGrad"
                          x1="0"
                          y1="0"
                          x2="400"
                          y2="0"
                        >
                          <stop offset="0%" stopColor="rgba(56,189,248,0)" />
                          <stop offset="35%" stopColor="#38BDF8" />
                          <stop offset="65%" stopColor="#A5F3FC" />
                          <stop offset="100%" stopColor="rgba(99,102,241,0)" />
                        </linearGradient>
                      </defs>
                    </svg>

                    <motion.div
                      animate={{ y: [0, -8, 0], rotate: [2, 3, 2] }}
                      transition={{
                        duration: 5.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                      }}
                      className="relative w-[240px] sm:w-[274px] 3xl:w-[296px] rounded-[36px] p-[8px] bg-gradient-to-b from-slate-600 via-slate-900 to-slate-950 shadow-[0_34px_75px_-15px_rgba(11,21,40,0.68)] ring-1 ring-white/40"
                    >
                      <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-b from-[#0D234A] via-[#0B1732] to-[#081024] px-5 pt-4 pb-6 text-center text-white">
                        <div className="mx-auto mb-4 h-3.5 w-20 rounded-full bg-black/70 border border-white/10" />

                        <div className="relative mx-auto w-24 h-24 sm:w-28 sm:h-28 flex items-center justify-center">
                          <motion.div
                            animate={
                              callActive
                                ? {
                                    scale: [1, 1.1, 1],
                                    opacity: [0.55, 0.95, 0.55],
                                  }
                                : { scale: 1, opacity: 0.3 }
                            }
                            transition={{
                              duration: 2.2,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                            className="absolute inset-0 rounded-full border-2 border-cyan-300 shadow-[0_0_26px_rgba(34,211,238,0.75)]"
                          />
                          <div className="relative h-20 w-20 sm:h-24 sm:w-24 rounded-full overflow-hidden border-2 border-white/75 bg-slate-800">
                            <SafeImage
                              src={IMAGES.receptionist}
                              alt="BayBookedAI Receptionist"
                              className="h-full w-full object-cover"
                            />
                          </div>
                        </div>

                        <h3 className="mt-3.5 text-base sm:text-lg font-bold tracking-tight text-white">
                          AI Receptionist
                        </h3>
                        <p className="mt-1 text-xs italic text-cyan-200/90 font-medium">
                          {callActive
                            ? isMuted
                              ? "Microphone muted"
                              : `Answering your call · ${formattedTimer}`
                            : "Call ended — Tap Answer"}
                        </p>

                        <div className="mt-2.5 flex justify-center">
                          <Sparkles
                            className="w-4 h-4 text-sky-300/90"
                            aria-hidden="true"
                          />
                        </div>

                        <div className="mt-4 flex items-center justify-center gap-3.5">
                          <button
                            type="button"
                            onClick={() => setIsMuted((v) => !v)}
                            aria-label={isMuted ? "Unmute call" : "Mute call"}
                            className="flex flex-col items-center gap-1 focus-visible:outline-2 focus-visible:outline-cyan-300 rounded-lg p-1"
                          >
                            <span
                              className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors ${
                                isMuted
                                  ? "bg-amber-500 text-white"
                                  : "bg-white/15 hover:bg-white/25 text-white"
                              }`}
                            >
                              {isMuted ? (
                                <MicOff className="w-4 h-4" />
                              ) : (
                                <Mic className="w-4 h-4" />
                              )}
                            </span>
                            <span className="text-[11px] text-slate-200">
                              {isMuted ? "Unmute" : "Mute"}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setCallActive((v) => !v)}
                            aria-label={callActive ? "End call" : "Answer call"}
                            className="flex flex-col items-center gap-1 focus-visible:outline-2 focus-visible:outline-cyan-300 rounded-lg p-1"
                          >
                            <span
                              className={`flex h-11 w-11 items-center justify-center rounded-full shadow-lg transition-transform hover:scale-105 ${
                                callActive
                                  ? "bg-red-500 hover:bg-red-600 shadow-red-500/45"
                                  : "bg-emerald-500 hover:bg-emerald-600 shadow-emerald-500/45"
                              }`}
                            >
                              {callActive ? (
                                <PhoneOff className="w-4 h-4 text-white" />
                              ) : (
                                <Phone className="w-4 h-4 text-white" />
                              )}
                            </span>
                            <span className="text-[11px] text-slate-200">
                              {callActive ? "End" : "Answer"}
                            </span>
                          </button>

                          <button
                            type="button"
                            onClick={() => setIsSpeaker((v) => !v)}
                            aria-label={
                              isSpeaker ? "Disable speaker" : "Enable speaker"
                            }
                            className="flex flex-col items-center gap-1 focus-visible:outline-2 focus-visible:outline-cyan-300 rounded-lg p-1"
                          >
                            <span
                              className={`flex h-11 w-11 items-center justify-center rounded-full transition-colors ${
                                isSpeaker
                                  ? "bg-white/20 text-white"
                                  : "bg-white/10 hover:bg-white/20 text-white/75"
                              }`}
                            >
                              {isSpeaker ? (
                                <Volume2 className="w-4 h-4" />
                              ) : (
                                <VolumeX className="w-4 h-4" />
                              )}
                            </span>
                            <span className="text-[11px] text-slate-200">
                              Speaker
                            </span>
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  </motion.div>
                </motion.div>
              </div>
            </div>

            {/* Clean Proportional Silk Wave Divider Below Hero */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 overflow-hidden leading-none"
            >
              <svg
                viewBox="0 0 1440 120"
                fill="none"
                className="w-full h-12 sm:h-20 lg:h-24"
                preserveAspectRatio="none"
              >
                <path
                  d="M0,42 C340,118 720,-8 1120,66 C1280,96 1380,74 1440,42 L1440,120 L0,120 Z"
                  fill="rgba(255,255,255,0.62)"
                />
                <path
                  d="M0,74 C360,18 780,118 1180,44 C1310,20 1390,34 1440,56"
                  stroke="rgba(255,255,255,0.9)"
                  strokeWidth="2"
                />
              </svg>
            </div>
          </section>

          {/* ================================================================ */}
          {/*                         3. HOW IT WORKS                          */}
          {/* ================================================================ */}
          <section id="how-it-works" className="relative py-12 sm:py-16">
            <div className="bay-container">
              <SectionHeading
                eyebrow="HOW IT WORKS"
                titleStart="Simple. Powerful."
                titleHighlight="Automated."
                subtitle="Let BayBookedAI handle your calls, so you can focus on what you do best — fixing cars."
              />

              <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* 3 Connected Step Cards */}
                <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 items-stretch">
                  {[
                    {
                      step: "1",
                      icon: (
                        <Phone className="w-7 h-7 text-[#1D6BFF] fill-[#1D6BFF]" />
                      ),
                      title: "Connect Your Phone",
                      desc: "Link your business number in minutes.",
                    },
                    {
                      step: "2",
                      icon: <Bot className="w-8 h-8 text-[#1D6BFF]" />,
                      title: "We Handle the Calls",
                      desc: "Our AI books appointments and answers common questions.",
                    },
                    {
                      step: "3",
                      icon: (
                        <CalendarCheck className="w-7 h-7 text-[#1D6BFF]" />
                      ),
                      title: "Stay in Control",
                      desc: "Get real-time updates and manage everything online.",
                    },
                  ].map((item, idx) => (
                    <motion.div
                      key={item.step}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.45, delay: idx * 0.1 }}
                      whileHover={{ y: -5 }}
                      className="relative h-full glass-card rounded-2xl p-5 sm:p-4 lg:p-5 flex flex-col items-center justify-between text-center transition-shadow hover:shadow-xl"
                    >
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#1D6BFF] to-[#3B82F6] text-xs font-bold text-white shadow-md shadow-blue-500/25 mb-3 tabular-nums">
                        {item.step}
                      </span>

                      <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50/90 border border-blue-100">
                        {item.icon}
                      </div>

                      <div>
                        <h3 className="text-[15.5px] font-bold text-[#0B1528]">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-xs sm:text-[12.5px] text-[#475569] leading-relaxed">
                          {item.desc}
                        </p>
                      </div>

                      {idx < 2 && (
                        <div
                          aria-hidden="true"
                          className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 z-10 h-6 w-6 items-center justify-center rounded-full bg-white shadow-sm border border-blue-100 text-[#1D6BFF]"
                        >
                          <ArrowRight className="w-3.5 h-3.5" />
                        </div>
                      )}
                    </motion.div>
                  ))}
                </div>

                {/* Right: See It In Action Video Preview Card */}
                <motion.button
                  type="button"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.55, delay: 0.15 }}
                  onClick={() => {
                    setSimStep(1);
                    setSimPlaying(true);
                    setVideoModalOpen(true);
                  }}
                  aria-label="Open interactive AI receptionist call demo"
                  className="lg:col-span-5 group relative cursor-pointer overflow-hidden rounded-2xl min-h-[225px] shadow-xl border border-white/90 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  <SafeImage
                    src={IMAGES.mechanicBay}
                    alt="Automotive technician inspecting an engine bay"
                    className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-tr from-[#0B1528]/65 via-[#0B1528]/20 to-[#0B1528]/55" />

                  <div className="absolute top-4 right-5 text-right">
                    <span className="block text-sm sm:text-base font-bold italic text-white drop-shadow">
                      See It In Action
                    </span>
                    <svg
                      width="84"
                      height="12"
                      viewBox="0 0 84 12"
                      aria-hidden="true"
                      className="ml-auto mt-0.5"
                    >
                      <path
                        d="M4 7C28 2 56 2 80 5"
                        stroke="white"
                        strokeWidth="2"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <path
                        d="M16 10.5C38 7 58 7 74 9.5"
                        stroke="white"
                        strokeWidth="1.4"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </svg>
                  </div>

                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-600/75 backdrop-blur-md text-white shadow-2xl ring-4 ring-white/55 transition-transform duration-300 group-hover:scale-110">
                      <Play className="w-6 h-6 fill-white ml-1" />
                    </span>
                  </div>
                </motion.button>
              </div>
            </div>
          </section>

          {/* ================================================================ */}
          {/*                    4. WHY CHOOSE BAYBOOKEDAI                     */}
          {/* ================================================================ */}
          <section id="benefits" className="relative py-12 sm:py-16">
            <div className="bay-container">
              <SectionHeading
                eyebrow="WHY CHOOSE BAYBOOKEDAI"
                titleStart="Powerful Benefits for"
                titleHighlight="Auto Shops"
              />

              <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
                {/* 4 Benefit Cards */}
                <div className="lg:col-span-8 grid grid-cols-1 xs:grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    {
                      icon: <Calendar className="w-7 h-7 text-[#1D6BFF]" />,
                      title: "More Appointments",
                      desc: "Fill your schedule faster.",
                    },
                    {
                      icon: (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#38BDF8] to-[#1D6BFF] text-white font-extrabold text-base shadow-sm">
                          $
                        </div>
                      ),
                      title: "Recover Lost Revenue",
                      desc: "Never miss a potential customer.",
                    },
                    {
                      icon: (
                        <div className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#1D6BFF] text-[#1D6BFF] font-extrabold text-[10px] tabular-nums">
                          24/7
                        </div>
                      ),
                      title: "24/7 Availability",
                      desc: "Answer calls anytime, day or night.",
                    },
                    {
                      icon: (
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-[#38BDF8] to-[#1D6BFF] text-white shadow-sm">
                          <Smile className="w-5 h-5" />
                        </div>
                      ),
                      title: "Happier Customers",
                      desc: "Deliver outstanding service.",
                    },
                  ].map((benefit, idx) => (
                    <motion.div
                      key={benefit.title}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.45, delay: idx * 0.08 }}
                      whileHover={{ y: -5 }}
                      className="glass-card rounded-2xl p-5 flex flex-col justify-between transition-shadow hover:shadow-xl"
                    >
                      <div className="mb-4">{benefit.icon}</div>
                      <div>
                        <h3 className="text-[15.5px] font-bold text-[#0B1528] leading-snug">
                          {benefit.title}
                        </h3>
                        <p className="mt-1.5 text-xs text-[#475569] leading-relaxed">
                          {benefit.desc}
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Dark Navy-to-Purple Stats Card */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.97 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.55, delay: 0.12 }}
                  className="lg:col-span-4 relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#071432] via-[#122C6B] to-[#6D28D9] p-5 sm:p-7 text-white shadow-[0_22px_45px_-12px_rgba(91,33,182,0.52)] flex items-center"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute right-4 bottom-0 flex items-end gap-1.5 opacity-20"
                  >
                    {[36, 52, 46, 68, 84, 96].map((h, i) => (
                      <motion.div
                        key={i}
                        initial={{ scaleY: 0.15 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7, delay: 0.15 + i * 0.07 }}
                        style={{ height: `${h}px` }}
                        className="w-3 origin-bottom rounded-t bg-cyan-300"
                      />
                    ))}
                  </div>

                  <div className="relative z-10 grid grid-cols-3 gap-2 w-full text-center">
                    <div className="px-1">
                      <p className="text-lg xs:text-xl sm:text-[26px] font-extrabold tracking-tight font-mono whitespace-nowrap">
                        <AnimatedCounter prefix="+" target={300} suffix="%" />
                      </p>
                      <p className="mt-1 text-[10.5px] sm:text-xs text-blue-100/90 font-medium">
                        More Bookings
                      </p>
                    </div>
                    <div className="border-x border-white/15 px-1">
                      <p className="text-lg xs:text-xl sm:text-[26px] font-extrabold tracking-tight font-mono whitespace-nowrap">
                        <AnimatedCounter prefix="$" target={20} suffix="K+" />
                      </p>
                      <p className="mt-1 text-[10.5px] sm:text-xs text-blue-100/90 font-medium">
                        Recovered Revenue
                      </p>
                    </div>
                    <div className="px-1">
                      <p className="text-lg xs:text-xl sm:text-[26px] font-extrabold tracking-tight font-mono whitespace-nowrap">
                        <AnimatedCounter target={500} suffix="+" />
                      </p>
                      <p className="mt-1 text-[10.5px] sm:text-xs text-blue-100/90 font-medium">
                        Shops Onboarded
                      </p>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* ================================================================ */}
          {/*                5. REAL RESULTS: TESTIMONIALS & FAQ               */}
          {/* ================================================================ */}
          <section id="testimonials" className="relative py-12 sm:py-16">
            <div className="bay-container">
              <SectionHeading
                eyebrow="REAL RESULTS"
                titleStart="What Our Customers Say"
              />

              <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
                {/* Left Testimonial Carousel + Pagination Dots */}
                <div className="lg:col-span-6 flex flex-col">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, margin: "-50px" }}
                    transition={{ duration: 0.55 }}
                    className="relative flex-1 glass-card rounded-3xl p-6 sm:p-8 flex items-center"
                  >
                    <button
                      type="button"
                      aria-label="Previous testimonial"
                      onClick={() =>
                        setActiveTestimonial(
                          (prev) =>
                            (prev - 1 + TESTIMONIALS.length) %
                            TESTIMONIALS.length
                        )
                      }
                      className="hidden sm:flex absolute -left-4 top-1/2 -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-white shadow-md border border-slate-100 text-slate-500 hover:text-blue-600 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      aria-label="Next testimonial"
                      onClick={() =>
                        setActiveTestimonial(
                          (prev) => (prev + 1) % TESTIMONIALS.length
                        )
                      }
                      className="hidden sm:flex absolute -right-4 top-1/2 -translate-y-1/2 z-20 h-9 w-9 items-center justify-center rounded-full bg-white shadow-md border border-slate-100 text-slate-500 hover:text-blue-600 transition-colors focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeTestimonial}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }}
                        transition={{ duration: 0.28 }}
                        className="flex flex-col sm:flex-row items-center sm:items-start gap-5 w-full"
                      >
                        <SafeImage
                          src={TESTIMONIALS[activeTestimonial].avatar}
                          alt={TESTIMONIALS[activeTestimonial].name}
                          className="h-24 w-24 sm:h-28 sm:w-28 rounded-full object-cover shrink-0 ring-4 ring-white shadow-md"
                        />

                        <div className="flex-1 text-center sm:text-left">
                          <p className="text-sm sm:text-[15px] font-semibold text-[#1E293B] leading-relaxed">
                            &ldquo;{TESTIMONIALS[activeTestimonial].quote}&rdquo;
                          </p>

                          <div className="mt-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
                            <div>
                              <p className="font-bold text-[#0B1528] text-sm sm:text-base">
                                {TESTIMONIALS[activeTestimonial].name}
                              </p>
                              <p className="text-xs italic text-[#475569]">
                                {TESTIMONIALS[activeTestimonial].role}
                              </p>
                            </div>

                            <div
                              className="flex items-center justify-center sm:justify-end gap-0.5 text-amber-400"
                              aria-label="5 out of 5 stars"
                            >
                              {Array.from({ length: 5 }).map((_, i) => (
                                <Star
                                  key={i}
                                  className="w-4 h-4 fill-amber-400"
                                />
                              ))}
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </motion.div>

                  {/* Dots + Mobile Controls */}
                  <div className="mt-4 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      aria-label="Previous testimonial"
                      onClick={() =>
                        setActiveTestimonial(
                          (prev) =>
                            (prev - 1 + TESTIMONIALS.length) %
                            TESTIMONIALS.length
                        )
                      }
                      className="sm:hidden flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm border border-slate-200 text-slate-600"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-2">
                      {TESTIMONIALS.map((_, i) => (
                        <button
                          key={i}
                          type="button"
                          aria-label={`View testimonial ${i + 1}`}
                          onClick={() => setActiveTestimonial(i)}
                          className={`h-2 rounded-full transition-all focus-visible:outline-2 focus-visible:outline-blue-600 ${
                            activeTestimonial === i
                              ? "w-5 bg-[#1D6BFF]"
                              : "w-2 bg-slate-300 hover:bg-blue-300"
                          }`}
                        />
                      ))}
                    </div>

                    <button
                      type="button"
                      aria-label="Next testimonial"
                      onClick={() =>
                        setActiveTestimonial(
                          (prev) => (prev + 1) % TESTIMONIALS.length
                        )
                      }
                      className="sm:hidden flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-sm border border-slate-200 text-slate-600"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Right FAQ Card */}
                <motion.div
                  id="faq"
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.55 }}
                  className="lg:col-span-6 glass-card rounded-3xl p-6 sm:p-8"
                >
                  <div className="flex items-center justify-between gap-3 mb-4">
                    <h3 className="text-lg sm:text-xl font-extrabold text-[#0B1528]">
                      Frequently Asked Questions
                    </h3>
                    <button
                      type="button"
                      onClick={() => setShowAllFaqs((v) => !v)}
                      className="inline-flex items-center gap-1 text-xs sm:text-[13px] font-bold text-[#1D6BFF] hover:underline whitespace-nowrap shrink-0 min-h-[36px] px-2 rounded focus-visible:outline-2 focus-visible:outline-blue-600"
                    >
                      <span>{showAllFaqs ? "Show Fewer" : "View All FAQ"}</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <div className="divide-y divide-slate-200/75">
                    {visibleFaqs.map((faq, idx) => {
                      const isOpen = openFaq === idx;
                      return (
                        <div key={faq.q} className="py-3">
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            onClick={() => setOpenFaq(isOpen ? null : idx)}
                            className="flex w-full min-h-[44px] items-center justify-between gap-4 text-left font-semibold text-sm sm:text-[15px] text-[#0B1528] hover:text-[#1D6BFF] transition-colors focus-visible:outline-2 focus-visible:outline-blue-600 rounded"
                          >
                            <span>{faq.q}</span>
                            <span className="text-[#1D6BFF] shrink-0">
                              {isOpen ? (
                                <Minus className="w-4 h-4" />
                              ) : (
                                <Plus className="w-4 h-4" />
                              )}
                            </span>
                          </button>

                          <AnimatePresence initial={false}>
                            {isOpen && (
                              <motion.div
                                initial={{ opacity: 0, y: -4 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -4 }}
                                transition={{ duration: 0.2 }}
                              >
                                <p className="pt-2 pb-1 text-xs sm:text-sm text-[#475569] leading-relaxed">
                                  {faq.a}
                                </p>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* ================================================================ */}
          {/*                    6. BOTTOM BOOK A DEMO BANNER                  */}
          {/* ================================================================ */}
          <section className="relative pt-2 pb-14 sm:pb-20">
            <div className="bay-container">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.6 }}
                className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-[#061128] via-[#0B224E] to-[#11316E] text-white shadow-2xl border border-white/15"
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                >
                  <SafeImage
                    src={IMAGES.bottomCoupe}
                    alt="Sapphire blue sports coupe in glowing light arch"
                    className="h-full w-full object-cover object-center sm:object-right opacity-45 sm:opacity-90"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-[#061128] via-[#061128]/88 to-transparent" />
                </div>

                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 items-center gap-6">
                  <div className="lg:col-span-7 space-y-4 p-6 sm:p-10 lg:p-12">
                    <span className="inline-flex items-center rounded-full bg-white/10 backdrop-blur-md border border-white/25 px-4 py-1.5 text-xs sm:text-[13px] font-semibold text-blue-100">
                      Ready to Transform Your Business?
                    </span>

                    <h2 className="section-title font-extrabold tracking-tight text-white">
                      Book a <span className="text-[#38BDF8]">Demo</span> Today
                    </h2>

                    <p className="text-sm sm:text-base text-blue-100/90 max-w-lg leading-relaxed">
                      See how BayBookedAI can help your auto shop grow.
                    </p>

                    <div className="pt-2">
                      <button
                        type="button"
                        onClick={() => setDemoModalOpen(true)}
                        className="group relative overflow-hidden inline-flex items-center gap-2.5 rounded-full btn-ai-gradient min-h-[48px] px-7 py-3.5 text-sm sm:text-[15px] font-bold text-white shadow-xl shadow-blue-600/35 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300"
                      >
                        <span className="relative z-10">Book a Demo</span>
                        <ArrowRight className="relative z-10 w-4 h-4 transition-transform group-hover:translate-x-1" />
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent animate-shimmer"
                        />
                      </button>
                    </div>
                  </div>

                  {/* Curved Dark Glass Right Wing */}
                  <div className="lg:col-span-5 h-full flex items-center justify-end p-6 pt-0 lg:p-0">
                    <div className="w-full lg:w-auto lg:min-w-[300px] rounded-2xl lg:rounded-r-none lg:rounded-l-[135px] bg-[#071530]/80 backdrop-blur-xl border border-white/20 lg:border-r-0 px-6 py-6 sm:px-8 lg:py-16 space-y-4">
                      {[
                        "Set up in minutes",
                        "AI handles calls",
                        "Get more bookings",
                      ].map((point) => (
                        <div key={point} className="flex items-center gap-3">
                          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#38BDF8] text-[#061128]">
                            <Check className="w-3.5 h-3.5 stroke-[3]" />
                          </span>
                          <span className="text-sm sm:text-[15px] font-semibold text-white">
                            {point}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        </main>

        {/* Quiet Footer */}
        <footer className="relative border-t border-blue-200/70 bg-white/55 backdrop-blur-sm py-7">
          <div className="bay-container flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#475569]">
            <BrandLogo variant="light" />
            <div className="flex flex-wrap items-center justify-center gap-6 font-medium">
              <a
                href="#benefits"
                className="hover:text-[#1D6BFF] transition-colors"
              >
                Features
              </a>
              <a
                href="#how-it-works"
                className="hover:text-[#1D6BFF] transition-colors"
              >
                How It Works
              </a>
              <a
                href="#testimonials"
                className="hover:text-[#1D6BFF] transition-colors"
              >
                Testimonials
              </a>
              <a href="#faq" className="hover:text-[#1D6BFF] transition-colors">
                FAQ
              </a>
            </div>
            <p className="text-xs text-[#64748B]">
              &copy; {new Date().getFullYear()} BayBookedAI. All rights
              reserved.
            </p>
          </div>
        </footer>

        {/* ================================================================== */}
        {/*                          BOOK A DEMO MODAL                         */}
        {/* ================================================================== */}
        <AnimatePresence>
          {demoModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="demo-modal-title"
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative w-full max-w-md rounded-3xl bg-white p-6 sm:p-8 shadow-2xl border border-blue-100"
              >
                <button
                  type="button"
                  onClick={() => setDemoModalOpen(false)}
                  aria-label="Close booking dialog"
                  className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full text-slate-500 hover:bg-slate-100 hover:text-slate-800 focus-visible:outline-2 focus-visible:outline-blue-600"
                >
                  <X className="w-5 h-5" />
                </button>

                {savedRequest ? (
                  <div className="py-4 text-center space-y-3">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                      <Check className="w-7 h-7" />
                    </div>
                    <h3
                      id="demo-modal-title"
                      className="text-xl font-extrabold text-[#0B1528]"
                    >
                      Demo Request Confirmed
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      We received the demo request for{" "}
                      <span className="font-semibold text-[#0B1528]">
                        {savedRequest.shopName}
                      </span>{" "}
                      ({savedRequest.email}) on {savedRequest.submittedAt}.
                    </p>
                    <button
                      type="button"
                      onClick={resetSavedDemo}
                      className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1D6BFF] hover:underline"
                    >
                      Submit another shop
                    </button>
                  </div>
                ) : (
                  <>
                    <h3
                      id="demo-modal-title"
                      className="text-xl sm:text-2xl font-extrabold text-[#0B1528]"
                    >
                      Book Your Live Demo
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">
                      Hear how BayBookedAI answers calls for your repair shop.
                    </p>

                    <form
                      onSubmit={handleDemoSubmit}
                      className="mt-5 space-y-3.5"
                    >
                      <div>
                        <label
                          htmlFor="shop-name"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Auto Shop Name
                        </label>
                        <input
                          id="shop-name"
                          type="text"
                          value={shopName}
                          onChange={(e) => setShopName(e.target.value)}
                          placeholder="Prime Auto Repair"
                          className="w-full min-h-[44px] rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#0B1528] focus:border-blue-600 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="work-email"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Work Email
                        </label>
                        <input
                          id="work-email"
                          type="email"
                          value={workEmail}
                          onChange={(e) => setWorkEmail(e.target.value)}
                          placeholder="owner@primeauto.com"
                          className="w-full min-h-[44px] rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#0B1528] focus:border-blue-600 focus:outline-none"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="shop-phone"
                          className="block text-xs font-semibold text-slate-700 mb-1"
                        >
                          Shop Phone Number
                        </label>
                        <input
                          id="shop-phone"
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="(213) 555-0194"
                          className="w-full min-h-[44px] rounded-xl border border-slate-300 px-4 py-2.5 text-sm text-[#0B1528] focus:border-blue-600 focus:outline-none font-mono"
                        />
                      </div>

                      {formError && (
                        <p
                          role="alert"
                          className="text-xs font-semibold text-red-600 bg-red-50 border border-red-200 rounded-xl px-3 py-2"
                        >
                          {formError}
                        </p>
                      )}

                      <button
                        type="submit"
                        className="w-full min-h-[46px] rounded-full btn-ai-gradient py-3 text-sm font-bold text-white shadow-lg"
                      >
                        Schedule My Demo
                      </button>
                    </form>
                  </>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* ================================================================== */}
        {/*                  WATCH DEMO / LIVE CALL SIMULATION MODAL           */}
        {/* ================================================================== */}
        <AnimatePresence>
          {videoModalOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4"
            >
              <motion.div
                role="dialog"
                aria-modal="true"
                aria-labelledby="sim-modal-title"
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.94, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="relative w-full max-w-xl rounded-3xl bg-[#071432] p-6 sm:p-8 text-white shadow-2xl border border-cyan-400/25"
              >
                <button
                  type="button"
                  onClick={() => setVideoModalOpen(false)}
                  aria-label="Close live call simulation"
                  className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full text-slate-300 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-cyan-300"
                >
                  <X className="w-5 h-5" />
                </button>

                <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  <PhoneCall className="w-3.5 h-3.5" />
                  <span>Live AI Call Simulation</span>
                </div>
                <h3
                  id="sim-modal-title"
                  className="mt-2 text-xl sm:text-2xl font-extrabold tracking-tight"
                >
                  See BayBookedAI In Action
                </h3>
                <p className="mt-1 text-sm text-blue-100/85">
                  Sample call: Customer requesting a brake inspection for a 2021
                  Accord.
                </p>

                <div className="mt-5 rounded-2xl bg-slate-900/85 border border-white/10 p-4 space-y-2.5 text-xs sm:text-sm max-h-[290px] overflow-y-auto">
                  {SIMULATION_LINES.slice(0, simStep).map((line, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`rounded-xl p-3 ${
                        line.speaker === "BayBookedAI"
                          ? "bg-blue-600/25 border border-blue-400/25"
                          : "bg-white/10"
                      }`}
                    >
                      <span
                        className={`font-bold ${
                          line.speaker === "BayBookedAI"
                            ? "text-cyan-300"
                            : "text-slate-200"
                        }`}
                      >
                        {line.speaker}:
                      </span>{" "}
                      <span className="text-slate-100">{line.text}</span>
                    </motion.div>
                  ))}
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setSimPlaying((v) => !v)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-2 min-h-[40px] text-xs font-semibold text-white transition-colors"
                    >
                      {simPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5" /> Pause
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5" /> Resume
                        </>
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setSimStep(1);
                        setSimPlaying(true);
                      }}
                      className="inline-flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 px-3.5 py-2 min-h-[40px] text-xs font-semibold text-white transition-colors"
                    >
                      <RotateCcw className="w-3.5 h-3.5" /> Replay
                    </button>
                    <div className="hidden sm:block">
                      <LiveWaveform barsCount={14} active={simPlaying} />
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setVideoModalOpen(false);
                      setDemoModalOpen(true);
                    }}
                    className="rounded-full btn-ai-gradient min-h-[42px] px-5 py-2.5 text-xs sm:text-sm font-bold text-white whitespace-nowrap shrink-0"
                  >
                    Create Your AI Agent
                  </button>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
