"use client";

import Image from "next/image";
import { useState } from "react";
import Navbar from "@/components/ui/navbar";
import Reveal from "@/components/ui/reveal";
import Footer from "@/components/ui/footer";
import AmbientLogo from "@/components/ui/ambient-logo";
import ReserveModal from "@/components/ui/reserve-modal";
import MenuModal from "@/components/ui/menu-modal";
import { motion } from "framer-motion";

const menuItems = [
  {
    image: "/images/menu/mocktail.jpg",
    title: "Citrus Bloom",
    text: "Bright, refreshing, and crafted to awaken the senses. A vibrant signature cooler layered with citrus notes, fresh ingredients, and the kind of presentation that turns every table into a moment worth remembering.",
  },
  {
    image: "/images/menu/sushi.jpg",
    title: "Eastern Indulgence",
    text: "Inspired by contemporary Asian cuisine, balancing texture, flavour, and visual artistry. Every bite is carefully prepared to deliver a dining experience that feels both familiar and unforgettable.",
  },
  {
    image: "/images/menu/rice-bowl.jpg",
    title: "Comfort Crafted",
    text: "Rich flavours, thoughtful preparation, and the warmth of a perfectly composed meal. Designed for guests who appreciate food that is both satisfying and memorable.",
  },
];

const testimonials = [
  {
    name: "Priya Sharma",
    handle: "@priyasharma",
    text: "Honestly the most aesthetic cafe in Vizag. The coffee is as good as the vibes — and the vibes are unreal.",
    rating: 5,
  },
  {
    name: "Arjun Reddy",
    handle: "@arjunreddy_vzm",
    text: "Came for the aesthetics. Stayed for the drinks. Now it is the first place I suggest when someone visits Vizag.",
    rating: 5,
  },
  {
    name: "Zainab Fathima",
    handle: "@zainabf",
    text: "Literally every corner is content-ready. But the coffee and food actually live up to the look, which is rare.",
    rating: 5,
  },
];

const instagramPosts = [
  { src: "/images/instagram/post-1.png", href: "https://www.instagram.com/p/DY7JEDKEibM/" },
  { src: "/images/instagram/post-2.png", href: "https://www.instagram.com/p/DYrpi3zilof/" },
  { src: "/images/instagram/post-3.png", href: "https://www.instagram.com/p/DXotjiHiioJ/" },
  { src: "/images/instagram/post-4.png", href: "https://www.instagram.com/p/DWWAcE7CqS4/" },
  { src: "/images/instagram/post-5.png", href: "https://www.instagram.com/p/DW_Y_3PEhZv/" },
  { src: "/images/instagram/post-6.png", href: "https://www.instagram.com/p/DW3uoEzisNc/" },
];

const experienceImages = [
  "/images/experience/experience-1.jpg",
  "/images/experience/experience-2.jpg",
  "/images/experience/experience-3.jpg",
];

const atmosphereImages = [
  "/images/atmosphere/atmosphere-1.jpg",
  "/images/atmosphere/atmosphere-2.jpg",
  "/images/atmosphere/atmosphere-3.jpg",
  "/images/atmosphere/atmosphere-4.jpg",
];

export default function Home() {
  const [reserveOpen, setReserveOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="relative bg-black text-white overflow-x-hidden">
      <AmbientLogo />

      {/* GLOBAL GLOW */}
      <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-orange-500/10 blur-[180px] rounded-full pointer-events-none" />

      {/* NAVBAR */}
      <Navbar onReserveOpen={() => setReserveOpen(true)} />

      {/* RESERVE MODAL */}
      <ReserveModal isOpen={reserveOpen} onClose={() => setReserveOpen(false)} />

      {/* MENU MODAL */}
      <MenuModal isOpen={menuOpen} onClose={() => setMenuOpen(false)} />

      {/* ─── HERO ─────────────────────────────────────────────────────── */}
      <Reveal>
        <section
          id="home"
          className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 overflow-hidden pt-20 pb-10"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,120,0,0.20),transparent_62%)]" />

          <div className="relative z-10 text-center max-w-4xl w-full">

            {/* Location + hours — real info, not marketing */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="text-xs tracking-[0.3em] text-white/35 uppercase mb-6"
            >
              Visakhapatnam &nbsp;·&nbsp; Open Daily &nbsp;·&nbsp; 11AM – 11PM
            </motion.p>

            {/* Brand name — dominant, the first thing noticed */}
            <motion.h1
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.9 }}
              className="text-[2.2rem] sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-[0.08em] bg-gradient-to-r from-orange-300 via-amber-400 to-orange-500 bg-clip-text text-transparent mb-5"
            >
              KAFA Cafe & Resto
            </motion.h1>

            {/* Amber separator */}
            <motion.div
              initial={{ opacity: 0, scaleX: 0 }}
              animate={{ opacity: 1, scaleX: 1 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="w-14 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent mx-auto mb-6"
            />

            {/* Tagline — supportive, not competing */}
            <motion.p
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.42, duration: 0.9 }}
              className="text-2xl sm:text-3xl md:text-4xl font-light italic text-white/60 tracking-wide mb-8"
            >
              Where Coffee Meets Culture
            </motion.p>

            {/* Short, honest description */}
            <motion.p
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-white/50 text-base md:text-lg max-w-lg mx-auto leading-relaxed mb-10"
            >
              Fresh coffee, good food, and a space worth staying in.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.78, duration: 0.7 }}
              className="flex items-center justify-center gap-4 sm:gap-6 flex-wrap"
            >
              <a
                href="#menu"
                className="px-8 py-4 rounded-full bg-orange-500 text-black font-semibold hover:scale-105 transition duration-300 shadow-[0_0_36px_rgba(255,120,0,0.3)] inline-block"
              >
                Explore Menu
              </a>

              <button
                type="button"
                onClick={() => setReserveOpen(true)}
                className="px-8 py-4 rounded-full border border-white/20 backdrop-blur-md hover:border-orange-400 hover:bg-white hover:text-black transition duration-300"
              >
                Reserve a Table
              </button>
            </motion.div>

          </div>
        </section>
      </Reveal>

      {/* ─── COFFEE STORY (unchanged per instruction) ─────────────────── */}
      <Reveal>
        <section id="story" className="relative py-16 md:py-32 px-6 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,120,0,0.08),transparent_65%)]" />

          <div className="absolute inset-0 flex items-center justify-center opacity-[0.04] pointer-events-none">
            <Image
              src="/kafa-logo.png"
              alt=""
              width={700}
              height={700}
              className="blur-sm"
            />
          </div>

          <div className="relative z-10 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <p className="uppercase tracking-[0.3em] text-orange-400 text-sm mb-5">
                The Heritage
              </p>
              <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-8">
                The Story Behind
                <br />
                Every Cup
              </h2>
              <p className="text-white/60 text-lg max-w-3xl mx-auto leading-relaxed">
                Inspired by the birthplace of coffee and crafted with cinematic
                ambience, KAFA blends culture, storytelling, and premium coffee
                experiences into unforgettable moments.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="relative overflow-hidden rounded-[35px] border border-white/10 h-[360px] md:h-[520px]"
              >
                <Image
                  fill
                  src="/story/coffee-story-1.webp"
                  alt="Coffee story at KAFA"
                  className="object-cover hover:scale-105 transition duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 80 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
              >
                <p className="uppercase tracking-[0.3em] text-orange-400 text-sm mb-5">
                  Coffee Heritage
                </p>
                <h3 className="text-4xl md:text-5xl font-bold mb-8 leading-tight">
                  From Ethiopian
                  <br />
                  Origins To
                  <br />
                  Modern Culture
                </h3>
                <p className="text-white/60 leading-relaxed mb-6">
                  KAFA takes inspiration from the legendary birthplace of coffee —
                  the Ethiopian forests where coffee culture first began.
                </p>
                <p className="text-white/55 leading-relaxed mb-6">
                  Every bean carries a journey through harvesting, drying,
                  roasting, and brewing — transforming tradition into
                  immersive modern cafe experiences.
                </p>
                <p className="text-white/50 leading-relaxed">
                  More than coffee, KAFA represents atmosphere,
                  connection, creativity, and unforgettable social moments.
                </p>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="relative mt-20 overflow-hidden rounded-[35px] border border-white/10 h-[260px] md:h-[480px]"
            >
              <Image
                fill
                src="/story/coffee-story-2.webp"
                alt="Coffee journey at KAFA"
                className="object-cover hover:scale-[1.02] transition duration-700"
                sizes="100vw"
              />
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ─── EXPERIENCE ───────────────────────────────────────────────── */}
      <Reveal>
        <section id="experience" className="py-16 md:py-32 px-6">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
            >
              <p className="uppercase tracking-[0.3em] text-orange-400 text-sm mb-5">
                The Experience
              </p>
              <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-8">
                Built For Your
                <br />
                Best Evenings
              </h2>
              <p className="text-white/60 text-lg leading-relaxed mb-10">
                KAFA is not just somewhere to grab coffee. It is a place you want
                to stay, come back to, and bring everyone you know.
              </p>
              <div className="space-y-5">
                {[
                  "Specialty coffee and signature drinks",
                  "Interiors designed to be shared",
                  "The kind of social energy that keeps you coming back",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-4">
                    <div className="w-3 h-3 rounded-full bg-orange-400 shrink-0" />
                    <p className="text-white/80">{item}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6"
            >
              <div className="space-y-4 sm:space-y-6">
                <div className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] h-[260px] sm:h-[420px]">
                  <Image
                    fill
                    src={experienceImages[0]}
                    alt="KAFA interior"
                    className="object-cover hover:scale-110 transition duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
                <div className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] h-[180px] sm:h-[220px]">
                  <Image
                    fill
                    src={experienceImages[1]}
                    alt="KAFA crafted drinks"
                    className="object-cover hover:scale-110 transition duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
              <div className="pt-0 sm:pt-20">
                <div className="relative overflow-hidden rounded-[24px] sm:rounded-[30px] h-[260px] sm:h-[520px]">
                  <Image
                    fill
                    src={experienceImages[2]}
                    alt="KAFA dining experience"
                    className="object-cover hover:scale-110 transition duration-700"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>
      </Reveal>

      {/* ─── MENU ─────────────────────────────────────────────────────── */}
      <Reveal>
        <section id="menu" className="relative py-16 md:py-32 px-6 bg-black overflow-hidden">
          <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-orange-500/10 blur-[180px] rounded-full pointer-events-none" />

          <div className="max-w-7xl mx-auto relative z-10">
            <div className="text-center mb-20">
              <p className="uppercase tracking-[0.3em] text-orange-400 text-sm mb-5">
                Signature Menu
              </p>
              <h2 className="text-5xl md:text-6xl font-bold mb-6">
                Taste The Artistry
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto text-lg">
                Every item on our menu has earned its place. Sip something you will
                talk about. Taste something you will come back for.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 md:gap-8">
              {menuItems.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 80 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -12, scale: 1.02 }}
                  transition={{ delay: index * 0.15, duration: 0.6 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden rounded-[32px] border border-white/10 bg-white/[0.03] backdrop-blur-sm hover:border-orange-400/40 hover:shadow-[0_0_60px_rgba(255,120,0,0.12)] transition-all duration-500"
                >
                  <div className="relative h-[380px] overflow-hidden">
                    <Image
                      fill
                      src={item.image}
                      alt={item.title}
                      className="object-cover group-hover:scale-110 transition duration-700"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-70 group-hover:opacity-90 transition duration-500" />
                  </div>

                  <div className="relative z-10 p-6 md:p-8 group-hover:-translate-y-1 transition duration-500">
                    <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                    <p className="text-white/60 leading-relaxed">{item.text}</p>
                  </div>
                </motion.div>
              ))}
            </div>

            {/* View Menu button */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.3 }}
              viewport={{ once: true }}
              className="mt-14 flex justify-center"
            >
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                className="px-10 py-4 rounded-full bg-orange-500 text-black font-semibold hover:scale-105 active:scale-95 transition duration-300 shadow-[0_0_48px_rgba(255,120,0,0.32)] tracking-wide"
              >
                View Menu
              </button>
            </motion.div>

          </div>
        </section>
      </Reveal>

      {/* ─── GALLERY ──────────────────────────────────────────────────── */}
      <Reveal>
        <section id="gallery" className="py-16 md:py-32 px-6 bg-[#050505]">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-20">
              <p className="uppercase tracking-[0.3em] text-orange-400 text-sm mb-5">
                Through The Lens
              </p>
              <h2 className="text-5xl md:text-6xl font-bold mb-6">
                Moments & Atmosphere
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto text-lg">
                Every corner at KAFA has character. Scroll through
                and find your spot before you even arrive.
              </p>
            </div>

            {/* 2 cols on mobile → 4 cols on desktop */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[250px]">
              <motion.div
                whileHover={{ scale: 1.03, y: -6 }}
                className="group relative overflow-hidden rounded-[20px] md:rounded-[30px] md:col-span-2 md:row-span-2"
              >
                <Image
                  fill
                  src={atmosphereImages[0]}
                  alt="KAFA cinematic ambience"
                  className="object-cover transition duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 50vw"
                />
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03, y: -6 }}
                className="group relative overflow-hidden rounded-[20px] md:rounded-[30px]"
              >
                <Image
                  fill
                  src={atmosphereImages[1]}
                  alt="KAFA coffee craft"
                  className="object-cover transition duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03, y: -6 }}
                className="group relative overflow-hidden rounded-[20px] md:rounded-[30px]"
              >
                <Image
                  fill
                  src={atmosphereImages[2]}
                  alt="KAFA interior design"
                  className="object-cover transition duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </motion.div>

              <motion.div
                whileHover={{ scale: 1.03, y: -6 }}
                className="group relative overflow-hidden rounded-[20px] md:rounded-[30px] md:col-span-2"
              >
                <Image
                  fill
                  src={atmosphereImages[3]}
                  alt="KAFA premium experience"
                  className="object-cover transition duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 50vw, 50vw"
                />
              </motion.div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ─── SMART DINING ─────────────────────────────────────────────── */}
      <Reveal>
        <section id="innovation" className="relative py-16 md:py-32 px-6 overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-orange-500/10 blur-[200px] rounded-full pointer-events-none" />

          <div className="relative z-10 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <p className="uppercase tracking-[0.3em] text-orange-400 text-sm mb-5">
                Smart Dining Experience
              </p>
              {/* text-6xl aligned with all other section headings */}
              <h2 className="text-5xl md:text-6xl font-bold leading-tight mb-8">
                Luxury Meets
                <br />
                Innovation
              </h2>
              <p className="text-white/60 text-lg max-w-3xl mx-auto leading-relaxed">
                We have built systems that stay invisible, so the experience
                stays effortless.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                {
                  title: "AI Menu Guide",
                  desc: "Not sure what to order? Ask the assistant. It recommends based on your mood, diet, or what is popular right now.",
                },
                {
                  title: "QR Table Ordering",
                  desc: "Scan the code at your table, browse the full menu, and order from your seat. No waiting, no flag-waving.",
                },
                {
                  title: "Fast Service",
                  desc: "Your order reaches the kitchen instantly. Less time waiting, more time enjoying the coffee.",
                },
                {
                  title: "Curated Atmosphere",
                  desc: "Music, lighting, and energy that shift with the time of day. Always set right for the moment.",
                },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -10, scale: 1.02 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden rounded-[28px] md:rounded-[32px] border border-white/10 bg-white/[0.03] backdrop-blur-xl p-6 md:p-8 hover:border-orange-400/40 hover:shadow-[0_0_60px_rgba(255,120,0,0.12)] transition-all duration-500"
                >
                  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-500 bg-[radial-gradient(circle_at_top,rgba(255,140,0,0.12),transparent_70%)]" />
                  {/* /25 opacity — slightly more visible than /20 */}
                  <div className="relative z-10 text-5xl font-black text-orange-400/25 mb-6">
                    0{index + 1}
                  </div>
                  <h3 className="relative z-10 text-2xl font-bold mb-5">{item.title}</h3>
                  <p className="relative z-10 text-white/60 leading-relaxed">{item.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ─── INSTAGRAM / SOCIAL PROOF ─────────────────────────────────── */}
      <Reveal>
        <section id="instagram" className="relative py-16 md:py-32 px-6 bg-[#050505] overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,120,0,0.06),transparent_60%)]" />

          <div className="relative z-10 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <p className="uppercase tracking-[0.3em] text-orange-400 text-sm mb-5">
                Live At KAFA
              </p>
              <h2 className="text-5xl md:text-6xl font-bold mb-6">
                Follow The KAFA Vibe
              </h2>
              <p className="text-white/60 max-w-xl mx-auto text-lg mb-8">
                Show up. Order something beautiful. Tag us.
                We always reshare the best ones.
              </p>
              <a
                href="https://www.instagram.com/thekafacafeandrestro?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 hover:border-orange-400 hover:bg-orange-400/10 transition duration-300 text-white/80 hover:text-white"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
                @thekafacafeandresto
              </a>
            </motion.div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
              {instagramPosts.map((post, index) => (
                <motion.a
                  key={index}
                  href={post.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.08, duration: 0.5 }}
                  viewport={{ once: true }}
                  className="group relative overflow-hidden rounded-[20px] aspect-square block"
                >
                  <Image
                    fill
                    src={post.src}
                    alt={`KAFA on Instagram — post ${index + 1}`}
                    className="object-cover transition duration-500 group-hover:scale-110"
                    sizes="(max-width: 768px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-black/55 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                    <svg className="w-9 h-9 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                    </svg>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ─── CONTACT ──────────────────────────────────────────────────── */}
      <Reveal>
        <section id="contact" className="relative py-16 md:py-32 px-6 overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(255,120,0,0.08),transparent_55%)]" />

          <div className="relative z-10 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <p className="uppercase tracking-[0.3em] text-orange-400 text-sm mb-5">
                Find Us
              </p>
              <h2 className="text-5xl md:text-6xl font-bold mb-6">Visit KAFA</h2>
              <p className="text-white/60 max-w-2xl mx-auto text-lg">
                Find us in Visakhapatnam. Coffee is always on,
                and the doors are always open.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 items-start">
              {/* Info cards */}
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="space-y-5"
              >
                {[
                  {
                    label: "Location",
                    value: "KAFA Cafe & Resto",
                    sub: "Visakhapatnam, Andhra Pradesh, India",
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                      </svg>
                    ),
                  },
                  {
                    label: "Phone",
                    value: "063054 67896",
                    sub: "Call or WhatsApp us",
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                      </svg>
                    ),
                  },
                  {
                    label: "Hours",
                    value: "Open Daily",
                    sub: "11:00 AM – 11:00 PM",
                    icon: (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={1.5} viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ),
                  },
                  {
                    label: "Instagram",
                    value: "@thekafacafeandresto",
                    sub: "Follow us for daily content",
                    icon: (
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    ),
                  },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="flex items-start gap-4 md:gap-5 p-4 md:p-6 rounded-[20px] md:rounded-[24px] border border-white/10 bg-white/[0.03] hover:border-orange-400/30 transition duration-300"
                  >
                    <div className="w-11 h-11 rounded-full bg-orange-500/15 flex items-center justify-center text-orange-400 shrink-0">
                      {item.icon}
                    </div>
                    <div>
                      <p className="text-orange-400 text-xs uppercase tracking-widest mb-1">{item.label}</p>
                      {item.label === "Phone" ? (
                        <a href="tel:06305467896" className="text-white font-semibold hover:text-orange-400 transition-colors duration-200">{item.value}</a>
                      ) : item.label === "Instagram" ? (
                        <a href="https://www.instagram.com/thekafacafeandrestro?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="text-white font-semibold hover:text-orange-400 transition-colors duration-200">{item.value}</a>
                      ) : (
                        <p className="text-white font-semibold">{item.value}</p>
                      )}
                      <p className="text-white/50 text-sm">{item.sub}</p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>

              {/* Map + Open in Maps button */}
              <motion.div
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                viewport={{ once: true }}
                className="flex flex-col gap-4"
              >
                <div className="overflow-hidden rounded-[32px] border border-white/10 h-[380px] lg:h-[420px]">
                  <iframe
                    src="https://maps.google.com/maps?q=KAFA+Cafe+and+Resto+Visakhapatnam&output=embed&z=17"
                    width="100%"
                    height="100%"
                    style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                    allowFullScreen
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    title="KAFA Cafe & Resto — Visakhapatnam"
                  />
                </div>

                <a
                  href="https://www.google.com/maps/search/KAFA+Cafe+and+Resto+Visakhapatnam"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl border border-white/15 bg-white/[0.03] hover:border-orange-400/40 hover:bg-orange-500/10 transition duration-300 text-white/70 hover:text-white text-sm font-medium"
                >
                  <svg className="w-4 h-4 text-orange-400 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  Open in Google Maps
                  <svg className="w-3.5 h-3.5 text-white/40 shrink-0" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                  </svg>
                </a>
              </motion.div>
            </div>
          </div>
        </section>
      </Reveal>

      {/* ─── TESTIMONIALS ─────────────────────────────────────────────── */}
      <Reveal>
        <section id="testimonials" className="relative py-16 md:py-32 px-6 bg-[#050505] overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,120,0,0.08),transparent_55%)]" />

          <div className="relative z-10 max-w-7xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              viewport={{ once: true }}
              className="text-center mb-20"
            >
              <p className="uppercase tracking-[0.3em] text-orange-400 text-sm mb-5">
                In Their Words
              </p>
              <h2 className="text-5xl md:text-6xl font-bold mb-6">
                Straight From Our Regulars
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto text-lg">
                Do not take our word for it. Here is what the people
                who keep coming back have to say.
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {testimonials.map((t, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  whileHover={{ y: -8 }}
                  transition={{ delay: index * 0.15, duration: 0.7 }}
                  viewport={{ once: true }}
                  className="relative p-6 md:p-8 rounded-[28px] md:rounded-[32px] border border-white/10 bg-white/[0.03] hover:border-orange-400/30 hover:shadow-[0_0_50px_rgba(255,120,0,0.08)] transition-all duration-500"
                >
                  <div className="text-6xl font-black text-orange-400/20 leading-none mb-4">&ldquo;</div>

                  <div className="flex gap-1 mb-6">
                    {Array.from({ length: t.rating }).map((_, i) => (
                      <svg key={i} className="w-5 h-5 text-orange-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>

                  <p className="text-white/70 leading-relaxed mb-8 text-lg">{t.text}</p>

                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400 font-bold text-sm shrink-0">
                      {t.name[0]}
                    </div>
                    <div>
                      <p className="text-white font-semibold">{t.name}</p>
                      <p className="text-white/40 text-sm">{t.handle}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ─── FOOTER ───────────────────────────────────────────────────── */}
      <Footer />
    </main>
  );
}
