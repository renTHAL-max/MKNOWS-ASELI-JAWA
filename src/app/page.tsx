"use client";
import OurServices from "@/Components/OurServices";
import StatisticCard from "@/Components/StatisticCard";
import { useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";

const images = [
  "https://images.unsplash.com/photo-1515187029135-18ee286d815b?w=600&h=400&fit=crop&q=80",
  "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=600&h=400&fit=crop&q=80",
  "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=400&fit=crop&q=80",
  "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?w=600&h=400&fit=crop&q=80",
  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?w=600&h=400&fit=crop&q=80",
  "https://images.unsplash.com/photo-1573164574511-73c773193279?w=600&h=400&fit=crop&q=80",
  "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop&q=80",
];

export default function Home() {
  const statsRef = useRef(null);
  const statsInView = useInView(statsRef, { once: true, margin: "-100px" });

  return (
    <div className="font-poppins bg-white text-[#02353C] min-w-screen overflow-x-hidden w-full scroll-smooth">

      {/* HERO */}
      <section className="pt-[80px] px-4 sm:px-6 lg:px-8 pb-8">
        <div
          className="relative w-full rounded-3xl overflow-hidden"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=1600&h=900&fit=crop&q=80')",
            backgroundSize: "cover",
            backgroundPosition: "center center",
            minHeight: "600px",
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />

          <div className="relative z-10 flex flex-col justify-end h-full min-h-[600px] px-10 sm:px-14 lg:px-16 pb-14 pt-16 max-w-[700px]">
            <h1
              className="font-montserrat font-extrabold text-white leading-[1.03] mb-5"
              style={{ fontSize: "clamp(2.8rem, 7vw, 5.5rem)" }}
            >
              <span className="text-[#B9F443]">M-Knows</span>
              <br />
              <span className="text-[#4697CE]">Consulting</span>
            </h1>
            <p className="text-white/80 font-montserrat text-sm sm:text-base max-w-xs leading-relaxed mb-8">
              A Meaningful, Contemporary, and Cutting Edge Learning for your organization.
            </p>
            <div className="flex items-center gap-3">
              <Link
                href="#our-services"
                className="inline-flex items-center gap-3 bg-[#70B946] hover:bg-[#5a9e38] text-white font-montserrat font-semibold rounded-full px-6 py-3 text-sm transition-colors shadow-lg"
              >
                Learn more
                <span className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-white/25">
                  <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                  </svg>
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT US */}
      <section className="bg-white py-10 px-4 sm:px-8 lg:px-16 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row gap-16 items-center">

            {/* Left - text */}
            <div className="lg:w-1/2 space-y-6">
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-montserrat font-extrabold leading-tight">
                <span className="text-[#B9F443]">About</span>{" "}
                <span className="text-[#4697CE]">Us</span>
              </h2>
              <p className="text-gray-600 font-montserrat text-lg lg:text-xl leading-relaxed">
                M-Knows Consulting adalah merek bersama milik PT. Menara
                Indonesia dan PT. Menara Pengetahuan Indonesia, yang bergerak di
                bidang konsultasi manajemen, solusi digital, dan pelatihan
                profesional. Berkantor di Jakarta dan Surabaya.
              </p>
              <p className="text-gray-600 font-montserrat text-lg lg:text-xl leading-relaxed">
                M-Knows telah sukses bermitra dengan berbagai perusahaan
                nasional dan multinasional, melalui pendekatan applicative
                contemporary, high impact, fun &amp; motivational.
              </p>

            </div>

            {/* Right - 2 kolom foto auto-scroll */}
            <div className="lg:w-1/2 w-full h-[520px] flex gap-3 overflow-hidden relative rounded-2xl">

              {/* Kolom kiri - scroll ke atas */}
              <div className="flex-1 overflow-hidden h-full scroll-col">
                <div className="animate-scroll-up flex flex-col gap-3">
                  {[...images, ...images].map((src, i) => (
                    <div key={i} className="rounded-2xl overflow-hidden flex-shrink-0 h-[220px] w-full">
                      <img src={src} alt={`M-Knows ${i}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>

              {/* Kolom kanan - scroll ke bawah */}
              <div className="flex-1 overflow-hidden h-full scroll-col">
                <div className="animate-scroll-down flex flex-col gap-3">
                  {[...images.slice().reverse(), ...images.slice().reverse()].map((src, i) => (
                    <div key={i} className="rounded-2xl overflow-hidden flex-shrink-0 h-[220px] w-full">
                      <img src={src} alt={`M-Knows ${i}`} className="w-full h-full object-cover" />
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* STATISTICS */}
      <section ref={statsRef} className="bg-white py-6 px-4 sm:px-8 lg:px-16">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-montserrat font-extrabold mb-4">
            <span className="text-[#B9F443]">Our</span>{" "}
            <span className="text-[#4697CE]">Statistics</span>
          </h2>
          <p className="text-gray-500 font-montserrat text-base lg:text-lg mb-12 max-w-2xl mx-auto">
            Pencapaian dan dedikasi kami dalam memberikan layanan terbaik
          </p>
          <div className="flex flex-wrap justify-center gap-6">
            <StatisticCard value={20}   label="Years"    description="of Experience" iconType="experience" />
            <StatisticCard value={2400} label="In-House" description="Training"      iconType="inhouse"    />
            <StatisticCard value={800}  label="Public"   description="Training"      iconType="public"     />
            <StatisticCard value={750}  label="Happy"    description="Clients"       iconType="happy"      />
          </div>
        </div>
      </section>

      {/* COMMITMENT BANNER */}
      <section className="bg-white py-4 px-4 sm:px-8 lg:px-16">
        <div className="max-w-3xl mx-auto">
          <div className="bg-[#0D5C6B] rounded-2xl px-10 sm:px-16 py-10 text-center">
            <p className="text-white font-montserrat text-xl sm:text-2xl font-semibold leading-relaxed">
              Kami berkomitmen memberikan layanan terbaik untuk mendukung pertumbuhan organisasi Anda.
            </p>
          </div>
        </div>
      </section>

      {/* OUR SERVICES */}
      <div id="our-services" className="bg-white">
        <OurServices />
      </div>

    </div>
  );
}
