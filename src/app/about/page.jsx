"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Store,
  CircleDollarSign,
  ShoppingBag,
  BadgeDollarSign,
  Share2,
  Camera,
  Briefcase,
  Truck,
  Headset,
  ShieldCheck,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const statsData = [
  {
    id: 1,
    value: "10.5k",
    label: "Sallers active our site",
    icon: Store,
  },
  {
    id: 2,
    value: "33k",
    label: "Mopnthly Produduct Sale",
    icon: CircleDollarSign,
    featured: true,
  },
  {
    id: 3,
    value: "45.5k",
    label: "Customer active in our site",
    icon: ShoppingBag,
  },
  {
    id: 4,
    value: "25k",
    label: "Anual gross sale in our site",
    icon: BadgeDollarSign,
  },
];

const teamMembers = [
  {
    id: 1,
    name: "Tom Cruise",
    role: "Founder & Chairman",
    image: "/images/about/tom-cruise.png",
  },
  {
    id: 2,
    name: "Emma Watson",
    role: "Managing Director",
    image: "/images/about/emma-watson.png",
  },
  {
    id: 3,
    name: "Will Smith",
    role: "Product Designer",
    image: "/images/about/will-smith.png",
  },
  {
    id: 4,
    name: "Tom Cruise",
    role: "Founder & Chairman",
    image: "/images/about/tom-cruise.png",
  },
  {
    id: 5,
    name: "Emma Watson",
    role: "Managing Director",
    image: "/images/about/emma-watson.png",
  },
  {
    id: 6,
    name: "Will Smith",
    role: "Product Designer",
    image: "/images/about/will-smith.png",
  },
];

export default function AboutPage() {
  // Mobile Stats Auto + Touch Slider State
  const [statSlide, setStatSlide] = useState(0);
  const [statDragOffset, setStatDragOffset] = useState(0);
  const [isStatDragging, setIsStatDragging] = useState(false);
  const [pauseStatAuto, setPauseStatAuto] = useState(false);

  const statStartXRef = useRef(0);
  const statPointerIdRef = useRef(null);
  const statResumeTimerRef = useRef(null);

  // Team Slider State (Same sliding animation + touch/pointer drag)
  const [cardsPerView, setCardsPerView] = useState(3);
  const [teamSlide, setTeamSlide] = useState(0);
  const [teamDragOffset, setTeamDragOffset] = useState(0);
  const [isTeamDragging, setIsTeamDragging] = useState(false);

  const teamStartXRef = useRef(0);
  const teamPointerIdRef = useRef(null);

  // Responsive cards per view for team slider
  useEffect(() => {
    const updateCardsPerView = () => {
      if (window.innerWidth < 768) {
        setCardsPerView(1);
      } else {
        setCardsPerView(3);
      }
    };
    updateCardsPerView();
    window.addEventListener("resize", updateCardsPerView);
    return () => window.removeEventListener("resize", updateCardsPerView);
  }, []);

  // Auto-advance statsData every 3 seconds on mobile (right-to-left)
  useEffect(() => {
    const interval = setInterval(() => {
      if (window.innerWidth < 640 && !isStatDragging && !pauseStatAuto) {
        setStatSlide((prev) => (prev + 1) % statsData.length);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isStatDragging, pauseStatAuto]);

  useEffect(() => {
    return () => {
      if (statResumeTimerRef.current) {
        clearTimeout(statResumeTimerRef.current);
      }
    };
  }, []);

  const scheduleStatAutoResume = () => {
    if (statResumeTimerRef.current) {
      clearTimeout(statResumeTimerRef.current);
    }
    statResumeTimerRef.current = setTimeout(() => {
      setPauseStatAuto(false);
    }, 4500);
  };

  const goToStatSlide = (nextIdx) => {
    const total = statsData.length;
    setStatSlide(((nextIdx % total) + total) % total);
    setPauseStatAuto(true);
    scheduleStatAutoResume();
  };

  const handleStatPointerDown = (e) => {
    if (e.target.closest("button")) return;
    statStartXRef.current = e.clientX;
    statPointerIdRef.current = e.pointerId;
    setIsStatDragging(true);
    setPauseStatAuto(true);
    setStatDragOffset(0);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleStatPointerMove = (e) => {
    if (!isStatDragging) return;
    const diff = e.clientX - statStartXRef.current;
    const clamped = Math.max(-140, Math.min(140, diff));
    setStatDragOffset(clamped);
  };

  const finishStatDrag = (e) => {
    if (!isStatDragging) return;
    const diff = e.clientX - statStartXRef.current;
    const threshold = 40;

    if (diff <= -threshold) {
      goToStatSlide(statSlide + 1);
    } else if (diff >= threshold) {
      goToStatSlide(statSlide - 1);
    } else {
      scheduleStatAutoResume();
    }

    if (statPointerIdRef.current !== null) {
      e.currentTarget.releasePointerCapture?.(statPointerIdRef.current);
      statPointerIdRef.current = null;
    }
    setIsStatDragging(false);
    setStatDragOffset(0);
  };

  // Team Slider Steps & Drag Handlers
  const maxTeamSlide = Math.max(0, teamMembers.length - cardsPerView);
  const safeTeamSlide = Math.min(teamSlide, maxTeamSlide);
  const totalTeamDots = maxTeamSlide + 1;

  const goToTeamSlide = (nextSlide) => {
    if (maxTeamSlide <= 0) {
      setTeamSlide(0);
      return;
    }
    const clamped = Math.max(0, Math.min(maxTeamSlide, nextSlide));
    setTeamSlide(clamped);
  };

  const stepTeamSlide = (delta) => {
    if (maxTeamSlide <= 0) return;
    const next = (safeTeamSlide + delta + totalTeamDots) % totalTeamDots;
    setTeamSlide(next);
  };

  const handleTeamPointerDown = (e) => {
    if (e.target.closest("a, button")) return;
    teamStartXRef.current = e.clientX;
    teamPointerIdRef.current = e.pointerId;
    setIsTeamDragging(true);
    setTeamDragOffset(0);
    e.currentTarget.setPointerCapture?.(e.pointerId);
  };

  const handleTeamPointerMove = (e) => {
    if (!isTeamDragging) return;
    const diff = e.clientX - teamStartXRef.current;
    const clamped = Math.max(-140, Math.min(140, diff));
    setTeamDragOffset(clamped);
  };

  const finishTeamDrag = (e) => {
    if (!isTeamDragging) return;
    const diff = e.clientX - teamStartXRef.current;
    const threshold = 40;

    if (diff <= -threshold) {
      stepTeamSlide(1);
    } else if (diff >= threshold) {
      stepTeamSlide(-1);
    }

    if (teamPointerIdRef.current !== null) {
      e.currentTarget.releasePointerCapture?.(teamPointerIdRef.current);
      teamPointerIdRef.current = null;
    }
    setIsTeamDragging(false);
    setTeamDragOffset(0);
  };

  const stepPercent = 100 / cardsPerView;

  return (
    <div className="max-w-7xl mx-auto px-4 pt-12 pb-24">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-2.5 text-sm text-gray-500 mb-12"
      >
        <Link href="/" className="hover:text-black transition-colors">
          Home
        </Link>
        <span>/</span>
        <span className="text-black font-medium">About</span>
      </nav>

      {/* 1. OUR STORY SECTION */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center mb-28">
        <div className="lg:col-span-5 space-y-6">
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-wide text-black">
            Our Story
          </h1>
          <p className="text-base leading-relaxed text-black">
            Launced in 2015, Exclusive is South Asia&apos;s premier online
            shopping makterplace with an active presense in Bangladesh.
            Supported by wide range of tailored marketing, data and service
            solutions, Exclusive has 10,500 sallers and 300 brands and serves 3
            millioins customers across the region.
          </p>
          <p className="text-base leading-relaxed text-black">
            Exclusive has more than 1 Million products to offer, growing at a
            very fast. Exclusive offers a diverse assotment in categories
            ranging from consumer.
          </p>
        </div>

        <div className="lg:col-span-7">
          <div className="w-full rounded-[4px] overflow-hidden bg-[#EB7EA8]">
            <img
              src="/images/about/our-story.png"
              alt="Two women holding shopping bags"
              className="w-full h-[380px] sm:h-[480px] object-cover object-center transition-transform duration-500 hover:scale-105"
            />
          </div>
        </div>
      </section>

      {/* 2. STATS CARDS (Mobile: Auto 3s + Touch Slide | Desktop: 4-col Grid) */}
      <section className="mb-28">
        {/* Mobile Auto + Touch Sliding Track */}
        <div
          onPointerDown={handleStatPointerDown}
          onPointerMove={handleStatPointerMove}
          onPointerUp={finishStatDrag}
          onPointerCancel={finishStatDrag}
          className="sm:hidden overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
        >
          <div
            style={{
              transform: `translateX(calc(-${statSlide * 100}% + ${statDragOffset}px))`,
              transition: isStatDragging
                ? "none"
                : "transform 450ms ease-in-out",
            }}
            className="flex w-full"
          >
            {statsData.map((stat) => {
              const Icon = stat.icon;
              return (
                <div key={stat.id} className="w-full shrink-0 px-1">
                  <div className="group rounded-[4px] border px-6 py-8 flex flex-col items-center justify-center text-center bg-white border-gray-300 text-black hover:bg-[#DB4444] hover:border-[#DB4444] hover:text-white transition-colors duration-300">
                    <div className="w-16 h-16 rounded-full flex items-center justify-center mb-5 bg-gray-300 group-hover:bg-white/30 transition-colors duration-300">
                      <div className="w-11 h-11 rounded-full flex items-center justify-center bg-black text-white group-hover:bg-white group-hover:text-black transition-colors duration-300">
                        <Icon className="w-6 h-6 stroke-[1.7]" />
                      </div>
                    </div>

                    <h2 className="text-3xl font-bold tracking-wider mb-2">
                      {stat.value}
                    </h2>
                    <p className="text-sm">{stat.label}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Stats Dots */}
          <div className="flex items-center justify-center gap-2.5 mt-5">
            {statsData.map((stat, idx) => (
              <button
                key={stat.id}
                type="button"
                onClick={() => goToStatSlide(idx)}
                aria-label={`Stat slide ${idx + 1}`}
                className={`w-2.5 h-2.5 rounded-full transition-colors cursor-pointer ${
                  statSlide === idx ? "bg-[#DB4444]" : "bg-gray-300"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Tablet & Desktop Grid */}
        <div className="hidden sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {statsData.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="group rounded-[4px] border px-6 py-8 flex flex-col items-center justify-center text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-md bg-white border-gray-300 text-black hover:bg-[#DB4444] hover:border-[#DB4444] hover:text-white"
              >
                <div className="w-16 h-16 rounded-full flex items-center justify-center mb-5 transition-colors duration-300 bg-gray-300 group-hover:bg-white/30">
                  <div className="w-11 h-11 rounded-full flex items-center justify-center transition-colors duration-300 bg-black text-white group-hover:bg-white group-hover:text-black">
                    <Icon className="w-6 h-6 stroke-[1.7]" />
                  </div>
                </div>

                <h2 className="text-3xl font-bold tracking-wider mb-2">
                  {stat.value}
                </h2>
                <p className="text-sm">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. TEAM SLIDER (Same Sliding Track Animation + Touch Drag + Mobile Buttons) */}
      <section className="mb-28">
        {/* Mobile Slide Controls */}
        <div className="flex md:hidden items-center justify-end gap-2.5 mb-4">
          <button
            type="button"
            onClick={() => stepTeamSlide(-1)}
            aria-label="Previous team member"
            className="w-9 h-9 rounded-full bg-[#F5F5F5] border border-gray-200 flex items-center justify-center text-black hover:bg-[#DB4444] hover:text-white active:scale-95 transition cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => stepTeamSlide(1)}
            aria-label="Next team member"
            className="w-9 h-9 rounded-full bg-[#F5F5F5] border border-gray-200 flex items-center justify-center text-black hover:bg-[#DB4444] hover:text-white active:scale-95 transition cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div
          onPointerDown={handleTeamPointerDown}
          onPointerMove={handleTeamPointerMove}
          onPointerUp={finishTeamDrag}
          onPointerCancel={finishTeamDrag}
          className="overflow-hidden select-none touch-pan-y cursor-grab active:cursor-grabbing"
        >
          <div
            style={{
              transform: `translateX(calc(-${
                safeTeamSlide * stepPercent
              }% + ${teamDragOffset}px))`,
              transition: isTeamDragging
                ? "none"
                : "transform 450ms ease-in-out",
            }}
            className="flex w-full"
          >
            {teamMembers.map((member) => (
              <div
                key={member.id}
                style={{ width: `${stepPercent}%` }}
                className="shrink-0 px-0 md:px-4 first:md:pl-0 last:md:pr-0"
              >
                <div className="group space-y-4">
                  <div className="bg-[#F5F5F5] rounded-[4px] h-[390px] pt-8 px-6 flex items-end justify-center overflow-hidden">
                    <img
                      src={member.image}
                      alt={member.name}
                      draggable={false}
                      className="max-h-full w-auto object-contain transition-transform duration-500 group-hover:scale-105 pointer-events-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <h3 className="text-2xl sm:text-3xl font-medium tracking-wide text-black">
                      {member.name}
                    </h3>
                    <p className="text-sm text-black">{member.role}</p>

                    <div className="flex items-center gap-4 pt-2 text-black">
                      <a
                        href="#share"
                        onClick={(e) => e.preventDefault()}
                        aria-label={`${member.name} Social`}
                        className="hover:text-[#DB4444] transition-colors"
                      >
                        <Share2 className="w-4 h-4" />
                      </a>
                      <a
                        href="#gallery"
                        onClick={(e) => e.preventDefault()}
                        aria-label={`${member.name} Gallery`}
                        className="hover:text-[#DB4444] transition-colors"
                      >
                        <Camera className="w-4 h-4" />
                      </a>
                      <a
                        href="#profile"
                        onClick={(e) => e.preventDefault()}
                        aria-label={`${member.name} Profile`}
                        className="hover:text-[#DB4444] transition-colors"
                      >
                        <Briefcase className="w-4 h-4" />
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pagination Dots Mapped Dynamically */}
        <div className="flex items-center justify-center gap-3 mt-10">
          {Array.from({ length: totalTeamDots }).map((_, dotIndex) => {
            const isActive = safeTeamSlide === dotIndex;
            return (
              <button
                key={dotIndex}
                type="button"
                onClick={() => goToTeamSlide(dotIndex)}
                aria-label={`Show team slide ${dotIndex + 1}`}
                className={`w-3.5 h-3.5 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                  isActive
                    ? "border-2 border-gray-400 p-0.5"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              >
                {isActive && (
                  <span className="w-2 h-2 rounded-full bg-[#DB4444] block" />
                )}
              </button>
            );
          })}
        </div>
      </section>

      {/* 4. SERVICE FEATURES */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-10 text-center py-4">
        <div className="group flex flex-col items-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-gray-200">
            <div className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center transition-colors duration-300 group-hover:bg-[#DB4444]">
              <Truck className="w-6 h-6" />
            </div>
          </div>
          <h4 className="text-lg font-bold transition-colors duration-200 group-hover:text-[#DB4444]">
            FREE AND FAST DELIVERY
          </h4>
          <p className="text-sm text-gray-600">
            Free delivery for all orders over $140
          </p>
        </div>

        <div className="group flex flex-col items-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-gray-200">
            <div className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center transition-colors duration-300 group-hover:bg-[#DB4444]">
              <Headset className="w-6 h-6" />
            </div>
          </div>
          <h4 className="text-lg font-bold transition-colors duration-200 group-hover:text-[#DB4444]">
            24/7 CUSTOMER SERVICE
          </h4>
          <p className="text-sm text-gray-600">
            Friendly 24/7 customer support
          </p>
        </div>

        <div className="group flex flex-col items-center space-y-3">
          <div className="w-16 h-16 rounded-full bg-gray-300 flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:bg-gray-200">
            <div className="w-11 h-11 rounded-full bg-black text-white flex items-center justify-center transition-colors duration-300 group-hover:bg-[#DB4444]">
              <ShieldCheck className="w-6 h-6" />
            </div>
          </div>
          <h4 className="text-lg font-bold transition-colors duration-200 group-hover:text-[#DB4444]">
            MONEY BACK GUARANTEE
          </h4>
          <p className="text-sm text-gray-600">
            We return money within 30 days
          </p>
        </div>
      </section>
    </div>
  );
}