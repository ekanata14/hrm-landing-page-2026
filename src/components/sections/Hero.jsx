import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Play, MapPin } from "lucide-react";
import Button from "../common/Button";
import Logo from "../../assets/images/logo.png";
import { useTranslation } from "react-i18next";

gsap.registerPlugin(useGSAP);

const Hero = () => {
  const containerRef = useRef(null);
  const leftContentRef = useRef(null);
  const rightContentRef = useRef(null);
  const { t } = useTranslation();

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      // Left Content Animations
      tl.from(".hero-label", { y: 20, opacity: 0, duration: 0.8, delay: 0.2 })
        .from(".hero-title-1", { y: 50, opacity: 0, duration: 1 }, "-=0.6")
        .from(".hero-title-2", { y: 50, opacity: 0, duration: 1 }, "-=0.8")
        .from(".hero-badge", { scale: 0.8, opacity: 0, duration: 0.8 }, "-=0.8")
        .from(".hero-desc", { y: 30, opacity: 0, duration: 0.8 }, "-=0.6")
        .from(".hero-buttons", { y: 20, opacity: 0, duration: 0.8 }, "-=0.6");

      // Right Content Animations (Glass Card)
      tl.from(
        rightContentRef.current,
        {
          x: 50,
          opacity: 0,
          duration: 1.2,
          ease: "back.out(1.2)",
        },
        "-=1",
      );
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-slate-50 dark:bg-[#0F172A] transition-colors duration-500"
    >
      {/* Soft Gradient Background Spots - MacOS Style */}
      <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-blue-200/40 dark:bg-blue-900/20 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-amber-100/40 dark:bg-amber-900/10 rounded-full blur-[100px]"></div>

      <div className="container mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        {/* Left Content */}
        <div ref={leftContentRef} className="max-w-2xl relative">
          <div className="hero-label flex items-center gap-3 mb-6">
            <div className="h-[2px] w-8 bg-brand-blue dark:bg-brand-gold"></div>
            <span className="text-xs font-bold tracking-[0.2em] text-brand-blue dark:text-brand-gold uppercase">
              {t("hero.est")}
            </span>
          </div>

          <div className="relative">
            <h1 className="hero-title-1 text-6xl md:text-7xl lg:text-8xl font-serif text-brand-black dark:text-white leading-tight">
              {t("hero.title")}
            </h1>
            <div className="flex flex-wrap items-center gap-4 lg:gap-8">
              <h1 className="hero-title-2 text-6xl md:text-7xl lg:text-8xl font-serif italic text-brand-black dark:text-white leading-tight">
                {t("hero.title2")}
              </h1>

              {/* Basecamp Badge */}
              <div className="hero-badge inline-flex items-center gap-2 bg-white dark:bg-white/10 border border-gray-200 dark:border-white/10 rounded-full px-4 py-2 shadow-sm backdrop-blur-sm -mt-2 lg:mt-4">
                <div className="bg-brand-blue rounded-full p-1.5 text-white">
                  <MapPin className="w-4 h-4" />
                </div>
                <div className="text-start leading-tight">
                  <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">
                    {t("hero.basecamp")}
                  </p>
                  <p className="text-xs font-bold text-gray-900 dark:text-white">
                    {t("hero.location_name")}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <p className="hero-desc text-lg text-gray-600 dark:text-gray-300 mt-8 mb-10 leading-relaxed max-w-lg">
            {t("hero.description")}{" "}
            <span className="font-bold text-brand-blue dark:text-brand-gold">
              {t("hero.ukhuwah")}
            </span>
            .
          </p>

          <div className="hero-buttons flex flex-wrap items-center gap-6">
            <button
              onClick={() =>
                document
                  .getElementById("activities")
                  .scrollIntoView({ behavior: "smooth" })
              }
              className="bg-brand-black dark:bg-white text-white dark:text-brand-black px-8 py-3 rounded-full font-bold text-sm tracking-wide hover:scale-105 transition-transform shadow-xl"
            >
              {t("hero.cta_program")}
            </button>
            <button className="group flex items-center gap-3 text-gray-600 dark:text-gray-300 font-medium hover:text-brand-black dark:hover:text-white transition-colors">
              <div className="w-10 h-10 rounded-full bg-gray-100 dark:bg-white/10 flex items-center justify-center group-hover:bg-brand-gold group-hover:text-white transition-colors">
                <Play className="w-4 h-4 fill-current ms-0.5 rtl:rotate-180" />
              </div>
              <span>{t("hero.cta")}</span>
            </button>
          </div>

          <div className="hero-desc h-[1px] w-full bg-gradient-to-r from-gray-200 to-transparent dark:from-gray-700 mt-12"></div>
        </div>

        {/* Right Content - Glass Card */}
        <div
          ref={rightContentRef}
          className="flex justify-center lg:justify-end relative"
        >
          <div className="relative w-full max-w-sm aspect-[4/5] rounded-[2.5rem] bg-gradient-to-br from-white/40 to-white/10 dark:from-white/10 dark:to-transparent backdrop-blur-2xl border border-white/40 dark:border-white/10 shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center text-center p-8 overflow-hidden group">
            {/* Glossy Overlay */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

            <img src={Logo} alt="Logo" className="w-32 h-32" />

            <h2 className="text-3xl font-serif font-bold text-brand-black dark:text-white mb-2 relative z-10">
              {t("hero.card_title")}
            </h2>
            <p className="text-xs font-bold tracking-[0.2em] text-brand-blue dark:text-brand-gold uppercase mb-8 relative z-10">
              {t("hero.card_subtitle")}
            </p>

            {/* Pagination Dots */}
            <div className="flex gap-2 mt-auto relative z-10">
              <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600"></div>
              <div className="w-8 h-2 rounded-full bg-brand-blue dark:bg-brand-gold"></div>
              <div className="w-2 h-2 rounded-full bg-gray-300 dark:bg-gray-600"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
