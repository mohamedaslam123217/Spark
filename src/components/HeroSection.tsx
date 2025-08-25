
import { Mail } from "lucide-react";

function BackgroundSparkPattern() {
  return (
    <svg className="absolute inset-0 w-full h-full -z-10" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <pattern id="spark-pattern" width="48" height="48" patternUnits="userSpaceOnUse">
          <path
            d="M24 2 L26 22 L46 24 L26 26 L24 46 L22 26 L2 24 L22 22 Z"
            fill="none"
            stroke="rgba(168,85,247,0.07)"
            strokeWidth="1"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#spark-pattern)" />
    </svg>
  );
}

function Logo() {
  return (
    <div className="absolute top-6 left-8 text-3xl font-extrabold tracking-wide">
      <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-transparent bg-clip-text">SPARK</span>
    </div>
  );
}

function Email() {
  return (
    <div className="absolute top-6 right-8 flex items-center gap-2 bg-black text-white px-5 py-2 rounded-full text-sm shadow-md">
      <Mail size={16} /> sparkdesignstudio2@gmail.com
    </div>
  );
}

function Availability() {
  return (
    <div className="mt-20 flex items-center gap-2 bg-black/90 text-white px-5 py-2 rounded-full text-xs shadow-md">
      <span className="w-2.5 h-2.5 rounded-full bg-green-400"></span>
      Available for Any Design Work
    </div>
  );
}

function Heading() {
  return (
    <h1 className="mt-8 text-4xl md:text-6xl font-extrabold text-center leading-tight">
      Give A Spark To <br />
      <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-transparent bg-clip-text">Your Brand</span>
    </h1>
  );
}

function Subtext() {
  return (
    <p className="mt-4 text-gray-600 text-center text-lg">If your business aspires to grow, distinguish itself</p>
  );
}

function CTAButton() {
  return (
    <button className="mt-6 px-7 py-3 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 text-white font-semibold shadow-lg hover:opacity-90 transition-all">Book a Call →</button>
  );
}

function PhotoSection() {
  return (
    <div className="mt-14 rounded-2xl overflow-hidden shadow-2xl max-w-5xl w-full">
      <img src="/assets/hero-image.png" alt="Creative professional at work" className="w-full h-full object-cover" />
    </div>
  );
}

function DecorativeSparkStar() {
  return (
    <div className="absolute bottom-20 right-20 w-20 h-20">
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        <defs>
          <linearGradient id="spark-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a855f7" />
            <stop offset="50%" stopColor="#ec4899" />
            <stop offset="100%" stopColor="#f97316" />
          </linearGradient>
        </defs>
        <path d="M50 0 L60 40 L100 50 L60 60 L50 100 L40 60 L0 50 L40 40 Z" fill="url(#spark-gradient)" />
      </svg>
    </div>
  );
}

const Hero: React.FC = () => {
  return (
    <section className="relative w-full min-h-screen flex flex-col items-center justify-start px-6 py-10 overflow-hidden bg-white">
      <BackgroundSparkPattern />
      <Logo />
      <Email />
      <Availability />
      <Heading />
      <Subtext />
      <CTAButton />
      <PhotoSection />
      <DecorativeSparkStar />
    </section>
  );
}

export default Hero;
