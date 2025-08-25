import React from "react";

const AboutSection: React.FC = () => {
  return (
    <section className="relative w-full bg-white py-20 px-6 flex flex-col items-center overflow-hidden">
      {/* Section Text */}
      <p className="text-gray-500 text-sm tracking-wide">About Us</p>
      <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-center">
        We Are The{" "}
        <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-transparent bg-clip-text">
          Sparkers
        </span>
      </h2>
      <p className="mt-4 max-w-2xl text-center text-gray-600">
        We are a passionate team of digital creators dedicated to transforming ideas into impactful digital experiences. Our unique blend of creativity and technical expertise sets us apart.
      </p>

      {/* Images */}
      <div className="relative flex justify-between items-center w-full max-w-6xl mt-16">
        {/* Left Person */}
        <div className="relative flex-1 flex justify-start">
          <div className="absolute -left-12 top-10 w-60 h-60 bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-400 rounded-full opacity-30 blur-2xl" />
          <img
            src="/assets/about-left.png" // replace with actual left image
            alt="Team Member Left"
            className="relative z-10 w-64 md:w-72 object-cover"
          />
        </div>

        {/* Center Spacer */}
        <div className="flex-1 hidden md:flex flex-col items-center"></div>

        {/* Right Person */}
        <div className="relative flex-1 flex justify-end">
          <div className="absolute -right-12 top-10 w-60 h-60 bg-gradient-to-tr from-purple-500 via-pink-500 to-orange-400 rounded-full opacity-30 blur-2xl" />
          <img
            src="/assets/about-right.png"
            alt="Team Member Right"
            className="relative z-10 w-64 md:w-72 object-cover rounded-lg shadow-lg"
          />
        </div>
      </div>

      {/* Additional Info */}
      <div className="mt-16 max-w-4xl text-center">
        <h3 className="text-2xl font-bold text-gray-900 mb-4">
          Our Vision
        </h3>
        <p className="text-gray-600">
          To be the catalyst that transforms businesses through innovative digital solutions, creating lasting impact and meaningful connections in the digital world.
        </p>
      </div>
    </section>
  );
};

export default AboutSection;
