import React, { useState, useEffect } from "react";

const youtubeVideos = [
  "k7vY_7hXC_s", // replace with your YouTube video IDs
  "r6DfCvid3OQ",
  "nmKP9WIXS1E",
  "6palw3X8i7w"
];

const HeroYouTubeSlider = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % youtubeVideos.length);
    }, 8000); // change every 8 seconds
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-screen overflow-hidden mt-4">
      {/* Video Backgrounds */}
      {youtubeVideos.map((id, idx) => (
        <iframe
          key={id}
          src={`https://www.youtube.com/embed/${id}?autoplay=1&mute=1&controls=0&loop=1&playlist=${id}`}
          title="YouTube video player"
          className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-1000 ${
            current === idx ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
          frameBorder="0"
          allow="autoplay; fullscreen"
        />
      ))}

      {/* Overlay */}
      <div className="absolute top-0 left-0 w-full h-full bg-black/50 z-20" />

      {/* Content */}
      <div className="relative z-30 flex flex-col justify-center items-center h-full text-center text-white px-6">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4 bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent animate-pulse">
          Bharat Gaming News
        </h1>
        <p className="text-lg md:text-2xl max-w-2xl mb-6">
          Watch the latest trailers, gameplay, and esports highlights.
        </p>
        <button className="px-6 py-3 bg-yellow-400 text-black rounded-2xl font-bold text-lg hover:bg-red-500 transition-all shadow-lg">
          Watch More
        </button>
      </div>
    </section>
  );
};

export default HeroYouTubeSlider;
