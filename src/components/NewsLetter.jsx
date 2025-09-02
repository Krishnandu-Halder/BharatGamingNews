import React from "react";

const Newsletter = () => {
  return (
    <section className="relative bg-gradient-to-r from-black via-purple-900 to-black py-16 px-6 text-center text-white">
      {/* Glow Effect Background */}
      {/* <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.15),_transparent)]"></div> */}

      <div className="relative z-10 max-w-3xl mx-auto">
        <h2 className="text-3xl md:text-5xl font-extrabold mb-4 bg-gradient-to-r from-yellow-400 to-red-500 bg-clip-text text-transparent">
          Subscribe to Our Newsletter
        </h2>
        <p className="text-gray-300 mb-8 text-lg">
          Get the latest gaming news, trailers, and esports updates delivered
          straight to your inbox. No spam, only pure gaming vibes 🎮🔥
        </p>

        {/* Subscription Form */}
        <form className="flex flex-col md:flex-row items-center justify-center gap-4">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full md:w-2/3 px-4 py-3 rounded-xl text-black outline-none focus:ring-2 focus:ring-yellow-400"
            required
          />
          <button
            type="submit"
            className="px-6 py-3 bg-yellow-400 text-black font-bold rounded-xl shadow-lg hover:bg-red-500 transition"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  );
};

export default Newsletter;
