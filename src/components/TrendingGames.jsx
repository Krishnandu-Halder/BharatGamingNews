import React from "react";
import { motion } from "framer-motion";

import gta6 from "../assets/gta6.png";
import valorant from "../assets/valorant.png";
import bgmi from "../assets/bgmi.png";
import cod from "../assets/callOfduty.png";

const trendingGames = [
  { title: "GTA 6", image: gta6, genre: "Action-Adventure" },
  { title: "Valorant", image: valorant, genre: "FPS" },
  { title: "BGMI", image: bgmi, genre: "Battle Royale" },
  { title: "Call of Duty: Warzone", image: cod, genre: "Shooter" },
];


const TrendingGames = () => {
  return (
    <section className="bg-black py-16 px-6 text-white">
      <div className="max-w-7xl mx-auto text-center mb-10">
        <h2 className="text-4xl md:text-5xl font-extrabold bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
          🔥 Trending Games
        </h2>
        <p className="text-gray-400 mt-4">
          Discover what’s hot in the gaming world right now.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {trendingGames.map((game, idx) => (
          <motion.div
            key={idx}
            className="bg-gradient-to-b from-purple-800 to-black rounded-2xl shadow-lg overflow-hidden cursor-pointer hover:shadow-yellow-400/50"
            whileHover={{ scale: 1.05, rotate: 1 }}
            whileTap={{ scale: 0.95 }}
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.2, duration: 0.6 }}
          >
            <img
              src={game.image}
              alt={game.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4 text-left">
              <h3 className="text-xl font-bold text-yellow-400">{game.title}</h3>
              <p className="text-gray-300 text-sm">{game.genre}</p>
            </div>
          </motion.div>
        ))}
      </div>
      
    </section>
  );
};

export default TrendingGames;
