"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function LandingPage() {
  
  return (
    <main className="bg-[#0a0a0a] text-white min-h-screen overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center text-center">
        <Image
          src="/images.jpeg" 
          alt="Gaming Background"
          fill
          className="object-cover opacity-40"
        />
        <div className="relative z-10 max-w-3xl">
          <motion.h1
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-extrabold mb-6 text-[#ff007a] drop-shadow-lg"
          >
            Level Up Your Gaming Experience
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-lg md:text-xl text-gray-300 mb-8"
          >
            Join millions of players and dive into the next generation of
            immersive gameplay.
          </motion.p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            href="#games"
            className="bg-[#ff007a] px-6 py-3 rounded-full font-semibold shadow-lg hover:bg-[#ff3399] transition"
          >
            Explore Games
          </motion.a>
        </div>
      </section>

      {/* Featured Games */}
      <section id="games" className="py-20 px-6 max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center text-[#ff007a]">
          Featured Games
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {[
            { title: "Cyber Raid", img: "/game1.jpeg" },
            { title: "Dragon Hunt", img: "/game2.jpeg" },
            { title: "Neon Drift", img: "/game3.jpeg" },
          ].map((game, index) => (
            <motion.div
              key={index}
              whileHover={{ scale: 1.05 }}
              className="bg-[#1a1a1a] rounded-xl overflow-hidden shadow-lg"
            >
              <Image
                src={game.img}
                alt={game.title}
                width={400}
                height={250}
                className="object-cover w-full h-56"
              />
              <div className="p-4">
                <h3 className="text-2xl font-bold mb-2">{game.title}</h3>
                <p className="text-gray-400">
                  Experience thrilling action and stunning visuals.
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-gradient-to-r from-[#ff007a] to-purple-600 py-16 text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Play?
        </h2>
        <p className="text-lg mb-6">
          Sign up today and be part of the ultimate gaming community.
        </p>
        <a
          href="/signup"
          className="bg-white text-[#ff007a] px-8 py-3 rounded-full font-semibold hover:bg-gray-200 transition"
        >
          Join Now
        </a>
      </section>

      {/* Footer */}
      <footer className="bg-black py-6 text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} GameVerse. All Rights Reserved.
      </footer>
    </main>
  );
}
