import React from "react";

const GamingSection = () => {
  return (
    <div className="w-full bg-black text-white">
      {/* Top Section */}
      <section className="h-[50vh] flex items-center justify-center bg-gradient-to-r from-purple-800 to-black">
        <h1 className="text-4xl font-extrabold">Welcome to Bharat Gaming News</h1>
      </section>

      {/* PNG Logo Between Sections */}
      <div className="relative flex justify-center -mt-16 z-10">
        <img
          src="/../assets/_ (1).jpeg" // replace with your PNG file path
          alt="Bharat Gaming Logo"
          className="w-40 h-40 object-contain drop-shadow-[0_0_15px_rgba(255,215,0,0.8)]"
        />
      </div>

      {/* Bottom Section */}
      <section className="h-[50vh] flex items-center justify-center bg-gradient-to-r from-black to-purple-900">
        <p className="text-xl font-medium">
          Get the latest gaming news, reviews, and esports updates here!
        </p>
      </section>
    </div>
  );
};

export default GamingSection;
