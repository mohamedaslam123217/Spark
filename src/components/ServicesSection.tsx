import { ArrowRight } from "lucide-react";

const Services: React.FC = () => {
  const services = [
    {
      title: "Digital Marketing",
      img: "/assets/service-digital.png",
    },
    {
      title: "Logo Designing",
      img: "/assets/service-logo.png",
    },
    {
      title: "Web Development",
      img: "/assets/service-web.png",
    },
    {
      title: "UI/UX Design",
      img: "/assets/service-uiux.png",
    },
    {
      title: "Brand Strategy",
      img: "/assets/service-brand.png",
    },
    {
      title: "Motion Graphics",
      img: "/assets/service-motion.png",
    },
  ];

  return (
    <section className="w-full bg-white py-20 px-6 flex flex-col items-center">
      {/* Section Title */}
      <p className="text-gray-500 text-sm tracking-wide">Our Services</p>
      <h2 className="mt-2 text-3xl md:text-4xl font-extrabold text-center">
        Why We Needed For You
      </h2>
      <p className="mt-4 max-w-2xl text-center text-gray-600">
        We offer a comprehensive range of digital services to help your business thrive in the modern digital landscape. Our expert team delivers innovative solutions tailored to your needs.
      </p>

      {/* Services Grid */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl w-full">
        {services.map((service, index) => (
          <div
            key={index}
            className="relative group rounded-2xl overflow-hidden shadow-lg"
          >
            {/* Background Image */}
            <img
              src={service.img}
              alt={service.title}
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

            {/* Card Content */}
            <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
              <h3 className="font-semibold text-lg">{service.title}</h3>
              <button className="flex items-center gap-2 bg-black px-4 py-2 rounded-full text-sm font-medium hover:bg-gray-800 transition">
                View Our Works <ArrowRight size={16} />
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Services;
