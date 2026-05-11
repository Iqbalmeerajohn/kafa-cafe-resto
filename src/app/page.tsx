"use client";

import Navbar from "@/components/ui/navbar";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="bg-black text-white overflow-hidden">

      {/* NAVBAR */}
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden">

        {/* GLOW BACKGROUND */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,120,0,0.25),transparent_60%)]" />

        {/* CONTENT */}
        <div className="relative z-10 text-center max-w-6xl">

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="uppercase tracking-[0.4em] text-orange-400 text-sm mb-8"
          >
            Luxury Cafe Experience
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="text-6xl md:text-8xl font-black leading-none mb-10"
          >
            Where Coffee
            <br />
            Meets Culture
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-white/70 text-lg md:text-2xl max-w-3xl mx-auto leading-relaxed mb-12"
          >
            Explore cinematic interiors, crafted beverages,
            and unforgettable premium moments.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex items-center justify-center gap-6 flex-wrap"
          >

            <button className="px-10 py-5 rounded-full bg-orange-500 text-black font-semibold text-lg hover:scale-105 transition duration-300">
              Explore Menu
            </button>

            <button className="px-10 py-5 rounded-full border border-white/20 hover:border-orange-400 hover:bg-white hover:text-black text-lg transition duration-300">
              Reserve Table
            </button>

          </motion.div>

        </div>

      </section>

      {/* ATMOSPHERE SECTION */}
      <section className="py-32 px-6">

        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}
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
              Cinematic
              <br />
              Nightlife
              <br />
              Atmosphere
            </h2>

            <p className="text-white/60 text-lg leading-relaxed mb-10">
              KAFA blends luxury cafe aesthetics with
              immersive ambience, crafted beverages,
              artistic interiors, and unforgettable social energy.
            </p>

            <div className="space-y-5">

              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-orange-400" />
                <p className="text-white/80">
                  Premium crafted beverages
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-orange-400" />
                <p className="text-white/80">
                  Luxury aesthetic interiors
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-3 h-3 rounded-full bg-orange-400" />
                <p className="text-white/80">
                  Social culture experiences
                </p>
              </div>

            </div>

          </motion.div>

          {/* RIGHT IMAGES */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="grid grid-cols-2 gap-6"
          >

            <div className="space-y-6">

              <div className="overflow-hidden rounded-[30px] h-[420px]">
                <img
                  src="/images/cafe1.jpg"
                  alt=""
                  className="w-full h-full object-cover hover:scale-110 transition duration-700"
                />
              </div>

              <div className="overflow-hidden rounded-[30px] h-[220px]">
                <img
                  src="/images/cafe2.jpg"
                  alt=""
                  className="w-full h-full object-cover hover:scale-110 transition duration-700"
                />
              </div>

            </div>

            <div className="pt-20">

              <div className="overflow-hidden rounded-[30px] h-[520px]">
                <img
                  src="/images/cafe3.jpg"
                  alt=""
                  className="w-full h-full object-cover hover:scale-110 transition duration-700"
                />
              </div>

            </div>

          </motion.div>

        </div>

      </section>

      {/* MENU SECTION */}
      <section className="py-32 px-6 bg-black">

        <div className="max-w-7xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >

            <p className="uppercase tracking-[0.3em] text-orange-400 text-sm mb-5">
              Signature Menu
            </p>

            <h2 className="text-5xl md:text-6xl font-bold mb-6">
              Taste The Artistry
            </h2>

            <p className="text-white/60 max-w-2xl mx-auto text-lg">
              Crafted beverages and gourmet experiences
              designed to elevate every moment.
            </p>

          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">

            {[
              {
                image: "/images/drink.jpg",
                title: "Liquid Gold",
                text: "Signature crafted beverage experience with luxury presentation and unforgettable taste.",
              },
              {
                image: "/images/dessert.jpg",
                title: "Sweet Luxury",
                text: "Premium dessert experiences designed for indulgence and visual perfection.",
              },
              {
                image: "/images/pasta.jpg",
                title: "Gourmet Essence",
                text: "Elevated dining aesthetics blended with rich flavors and artistic presentation.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 80 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.2, duration: 1 }}
                viewport={{ once: true }}
                className="group rounded-[30px] overflow-hidden bg-[#0b0b0b] border border-white/10 hover:border-orange-400/40 transition duration-500"
              >

                <div className="h-[350px] overflow-hidden">
                  <img
                    src={item.image}
                    alt=""
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
                  />
                </div>

                <div className="p-8">

                  <h3 className="text-2xl font-bold mb-3">
                    {item.title}
                  </h3>

                  <p className="text-white/60 leading-relaxed">
                    {item.text}
                  </p>

                </div>

              </motion.div>
            ))}

          </div>

        </div>

      </section>

      {/* GALLERY SECTION */}
<section className="py-32 px-6 bg-[#050505]">

  <div className="max-w-7xl mx-auto">

    <motion.div
      initial={{ opacity: 0, y: 80 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      viewport={{ once: true }}
      className="text-center mb-20"
    >

      <p className="uppercase tracking-[0.3em] text-orange-400 text-sm mb-5">
        Gallery
      </p>

      <h2 className="text-5xl md:text-6xl font-bold mb-6">
        Moments & Atmosphere
      </h2>

      <p className="text-white/60 max-w-2xl mx-auto text-lg">
        Discover the immersive ambience, luxury interiors,
        and unforgettable experiences of KAFA.
      </p>

    </motion.div>

    <div className="grid md:grid-cols-4 gap-6 auto-rows-[250px]">

      <motion.div
        whileHover={{ scale: 1.03 }}
        className="overflow-hidden rounded-[30px] md:col-span-2 md:row-span-2"
      >
        <img
          src="/images/gallery1.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.03 }}
        className="overflow-hidden rounded-[30px]"
      >
        <img
          src="/images/gallery2.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.03 }}
        className="overflow-hidden rounded-[30px]"
      >
        <img
          src="/images/gallery3.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </motion.div>

      <motion.div
        whileHover={{ scale: 1.03 }}
        className="overflow-hidden rounded-[30px] md:col-span-2"
      >
        <img
          src="/images/gallery4.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
      </motion.div>

    </div>

  </div>

</section>

    </main>
  );
}