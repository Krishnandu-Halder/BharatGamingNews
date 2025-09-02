import React from "react";

const DividerBanner = ({ image, title, subtitle }) => {
  return (
    <section
      className="relative w-full h-72 md:h-96 bg-center bg-cover"
      style={{ backgroundImage: `url(${image})` }}
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">
        {title && (
          <h2 className="text-3xl md:text-5xl font-extrabold text-white drop-shadow-lg">
            {title}
          </h2>
        )}
        {subtitle && (
          <p className="text-lg md:text-xl text-gray-200 mt-3 max-w-2xl">
            {subtitle}
          </p>
        )}
      </div>
    </section>
  );
};

export default DividerBanner;
