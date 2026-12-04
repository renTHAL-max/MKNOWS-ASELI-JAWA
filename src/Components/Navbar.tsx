"use client";

import { useState, useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown } from "lucide-react";
import data from "../DB/db.json";

const Navbar = () => {
  const [openMore, setOpenMore]       = useState(false);
  const [openService, setOpenService] = useState(false);
  const [activeSubmenu, setActiveSubmenu] = useState<string | null>(null);
  const [menuOpen, setMenuOpen]       = useState(false);
  const [scrolled, setScrolled]       = useState(false);
  const pathname = usePathname();
  const router   = useRouter();

  const toggleMore    = () => { setOpenMore(!openMore);       setOpenService(false); };
  const toggleService = () => { setOpenService(!openService); setOpenMore(false); };
  const handleSubmenu = (m: string) => setActiveSubmenu(m === activeSubmenu ? null : m);
  const navigateTo    = (href: string) => {
    router.push(href);
    setOpenMore(false); setOpenService(false); setMenuOpen(false);
  };

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-[9999] transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
      scrolled ? "px-4 sm:px-6 lg:px-8 pt-3 pb-1" : "px-0 pt-0 pb-0"
    }`}>
      <div className={`transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        scrolled
          ? "bg-white/70 backdrop-blur-md shadow-[0_4px_30px_rgba(0,0,0,0.08)] border border-white/40 rounded-2xl"
          : "bg-white border-b border-gray-100 w-full"
      }`}>

        {/* ─── top bar ─── */}
        <div className={`flex items-center justify-between transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          scrolled ? "h-[64px] px-6 lg:px-8" : "h-[80px] mx-auto max-w-[1380px] px-5 lg:px-10"
        }`}>

          {/* LOGO */}
          <div
            className="flex-shrink-0 cursor-pointer transition-transform duration-300 ease-out hover:scale-110"
            onClick={() => navigateTo("/")}
          >
            <img src="/images/logos/M-Knows.png" alt="M-Knows" className="h-[40px] w-auto object-contain" />
          </div>

          {/* DESKTOP NAV */}
          <div className="hidden lg:flex items-center gap-3">

            {/* pill container */}
            <div className="flex items-center gap-0.5 border border-gray-200 rounded-full bg-white px-2 py-1.5 shadow-sm">

              {data.navLinksStatics.map((link) => (
                <button key={link.id} onClick={() => navigateTo(link.href)}
                  className="relative px-4 py-1.5 rounded-full text-[13px] font-medium font-montserrat transition-colors">
                  {pathname === link.href && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-[#4697CE] rounded-full"
                      transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    />
                  )}
                  <span className={`relative z-10 ${pathname === link.href ? "text-white" : "text-gray-600 hover:text-[#02353C]"}`}>
                    {link.label}
                  </span>
                </button>
              ))}

              {/* Our Services */}
              <div className="relative">
                <button onClick={toggleService}
                  className={`flex items-center gap-1 px-4 py-1.5 rounded-full text-[13px] font-medium font-montserrat transition-all ${
                    openService ? "bg-gray-100 text-[#02353C]" : "text-gray-600 hover:bg-gray-100 hover:text-[#02353C]"
                  }`}>
                  Our Services
                  <ChevronDown size={13} className={`transition-transform ${openService ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {openService && (
                    <motion.div
                      initial={{ opacity: 0, y: -6, scale: .97 }}
                      animate={{ opacity: 1, y: 0,  scale: 1   }}
                      exit   ={{ opacity: 0, y: -6, scale: .97 }}
                      transition={{ duration: .15 }}
                      className="absolute top-[calc(100%+10px)] left-0 w-[260px] bg-white border border-gray-200 rounded-2xl shadow-xl p-3 z-50"
                    >
                      {["Training","Consulting","Digitalisasi"].map((menu) => (
                        <div key={menu} className="mb-0.5">
                          <button onClick={() => handleSubmenu(menu)}
                            className={`flex items-center justify-between w-full px-3 py-2 rounded-xl text-[13px] font-medium font-montserrat transition-all ${
                              activeSubmenu === menu ? "bg-[#E8F5E9] text-[#02353C]" : "text-gray-600 hover:bg-gray-50"
                            }`}>
                            {menu}
                            <ChevronDown size={12} className={`transition-transform ${activeSubmenu === menu ? "rotate-180" : ""}`} />
                          </button>
                          <AnimatePresence>
                            {activeSubmenu === menu && (
                              <motion.div initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:"auto" }} exit={{ opacity:0, height:0 }} className="overflow-hidden">
                                <div className="pl-3 py-1 space-y-0.5">
                                  {menu === "Training" && [
                                    ["Public In House Training","/training/public-in-house-training"],
                                    ["Bootcamp Program","/training/bootcamp"],
                                    ["Outbound & Event","/training/outbound-gallery"],
                                    ["Learning Management System","/training/lms"],
                                    ["Pengembangan LMS Kustom","/training/lms-pengembangan"],
                                  ].map(([l,h])=>(
                                    <p key={h} onClick={()=>navigateTo(h)} className="text-xs text-gray-500 hover:text-[#4697CE] cursor-pointer py-1 px-2 rounded hover:bg-gray-50 font-montserrat">{l}</p>
                                  ))}
                                  {menu === "Consulting" && [
                                    ["Brand Consulting","/consulting/brand-consulting"],
                                    ["Executive Coaching","/consulting/executive-coaching"],
                                    ["Hybrid Officer Development","/consulting/hybrid-officer-development"],
                                    ["Assessment for Technical Competency","/consulting/assessment-technical-competency"],
                                  ].map(([l,h])=>(
                                    <p key={h} onClick={()=>navigateTo(h)} className="text-xs text-gray-500 hover:text-[#4697CE] cursor-pointer py-1 px-2 rounded hover:bg-gray-50 font-montserrat">{l}</p>
                                  ))}
                                  {menu === "Digitalisasi" && [
                                    ["Solusi AI","/digitalisasi/SolusiAI"],
                                    ["Web Development","/digitalisasi/jasa-web-development"],
                                    ["Apps Development","/digitalisasi/apps-development"],
                                    ["Game Development","/digitalisasi/games-development"],
                                    ["Digital Marketing","/digitalisasi/digitals-marketing"],
                                    ["Content Creator","/digitalisasi/content-creator"],
                                    ["Virtual Reality","/digitalisasi/virtual-reality"],
                                  ].map(([l,h])=>(
                                    <p key={h} onClick={()=>navigateTo(h)} className="text-xs text-gray-500 hover:text-[#4697CE] cursor-pointer py-1 px-2 rounded hover:bg-gray-50 font-montserrat">{l}</p>
                                  ))}
                                </div>
                              </motion.div>
                            )}
                          </AnimatePresence>
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* More */}
              <div className="relative">
                <button onClick={toggleMore}
                  className={`flex items-center gap-1 px-4 py-1.5 rounded-full text-[13px] font-medium font-montserrat transition-all ${
                    openMore ? "bg-gray-100 text-[#02353C]" : "text-gray-600 hover:bg-gray-100 hover:text-[#02353C]"
                  }`}>
                  More
                  <ChevronDown size={13} className={`transition-transform ${openMore ? "rotate-180" : ""}`} />
                </button>
                <AnimatePresence>
                  {openMore && (
                    <motion.div
                      initial={{ opacity:0, y:-6, scale:.97 }}
                      animate={{ opacity:1, y:0,  scale:1   }}
                      exit   ={{ opacity:0, y:-6, scale:.97 }}
                      transition={{ duration:.15 }}
                      className="absolute right-0 top-[calc(100%+10px)] w-[200px] bg-white border border-gray-200 rounded-2xl shadow-xl p-3 z-50"
                    >
                      {data.Mores.map((item) => (
                        <button key={item.href} onClick={() => navigateTo(item.href)}
                          className="block w-full text-left px-3 py-2 rounded-xl text-[13px] font-montserrat text-gray-600 hover:bg-gray-50 hover:text-[#02353C] transition-all">
                          {item.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

            </div>{/* end pill container */}

            {/* CTA Button */}
            <button
              onClick={() => navigateTo("/more/contact")}
              className="flex items-center gap-2 bg-[#4697CE] hover:bg-[#02353C] text-white font-montserrat font-semibold text-[13px] rounded-full pl-5 pr-1.5 py-1.5 transition-colors shadow-sm"
            >
              Hubungi Kami
              <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/20">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" />
                </svg>
              </span>
            </button>

          </div>

          {/* Hamburger */}
          <div className="lg:hidden">
            <button onClick={() => setMenuOpen(!menuOpen)} className="text-[#02353C] p-2">
              {menuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>

        {/* MOBILE MENU */}
        <AnimatePresence>
          {menuOpen && (
            <motion.div
              initial={{ opacity:0, y:-8 }} animate={{ opacity:1, y:0 }} exit={{ opacity:0, y:-8 }}
              className="lg:hidden bg-white border-t border-gray-100 shadow-lg"
            >
              <div className="px-5 py-4 flex flex-col gap-1.5">
                {data.navLinksStatics.map((link) => (
                  <button key={link.id} onClick={() => navigateTo(link.href)}
                    className={`text-left px-4 py-2.5 rounded-xl text-sm font-montserrat font-medium transition-all ${
                      pathname === link.href ? "bg-[#E8F5E9] text-[#02353C]" : "text-gray-600 hover:bg-gray-50"
                    }`}>
                    {link.label}
                  </button>
                ))}
                <button onClick={toggleService} className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-montserrat text-gray-600 hover:bg-gray-50">
                  Our Services <ChevronDown size={14} className={openService ? "rotate-180" : ""} />
                </button>
                {openService && (
                  <div className="pl-4 space-y-0.5">
                    {["Training","Consulting","Digitalisasi"].map((menu) => (
                      <div key={menu}>
                        <button onClick={() => handleSubmenu(menu)}
                          className={`flex items-center justify-between w-full px-3 py-2 rounded-lg text-xs font-montserrat ${activeSubmenu === menu ? "text-[#02353C] font-semibold" : "text-gray-500"}`}>
                          {menu} <ChevronDown size={11} className={activeSubmenu === menu ? "rotate-180" : ""} />
                        </button>
                      </div>
                    ))}
                  </div>
                )}
                <button onClick={toggleMore} className="flex items-center justify-between px-4 py-2.5 rounded-xl text-sm font-montserrat text-gray-600 hover:bg-gray-50">
                  More <ChevronDown size={14} className={openMore ? "rotate-180" : ""} />
                </button>
                {openMore && data.Mores.map((item) => (
                  <button key={item.href} onClick={() => navigateTo(item.href)}
                    className="text-left px-7 py-2 text-xs font-montserrat text-gray-500 hover:text-[#02353C]">
                    {item.label}
                  </button>
                ))}
                <button onClick={() => navigateTo("/more/contact")}
                  className="mt-2 flex items-center justify-center gap-2 bg-[#4697CE] text-white font-montserrat font-semibold text-sm rounded-full px-6 py-3 hover:bg-[#02353C] transition-colors">
                  Hubungi Kami →
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
};

export default Navbar;
