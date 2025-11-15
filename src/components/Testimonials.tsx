import React, { useState } from "react";
import { Star, Quote, ChevronLeft, ChevronRight } from "lucide-react";

// ---------------- Types ----------------
interface Testimonial {
  id: number;
  name: string;
  location: string;
  rating: number;
  image: string;
  text: string;
  product: string;
}

// ---------------- Component ----------------
const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const testimonials: Testimonial[] = [
    {
      id: 1,
      name: "Sarah Johnson",
      location: "New York, USA",
      rating: 5,
      image: "/images/customer1.jpg",
      text: "Absolutely stunning envelopes! The quality exceeded my expectations. I used them for my wedding invitations and received so many compliments. The handcrafted details are impeccable.",
      product: "Golden Foil Envelopes",
    },
    {
      id: 2,
      name: "Michael Chen",
      location: "San Francisco, USA",
      rating: 5,
      image: "/images/customer2.jpg",
      text: "Best greeting cards I've ever purchased! The designs are unique and the paper quality is fantastic. My clients love receiving these cards. Will definitely order again!",
      product: "Designer Greeting Cards",
    },
    {
      id: 3,
      name: "Emily Rodriguez",
      location: "London, UK",
      rating: 5,
      image: "/images/customer3.jpg",
      text: "The decorative gift tags added such a special touch to my holiday gifts. Everyone asked where I got them from. Beautiful craftsmanship and fast shipping!",
      product: "Decorative Gift Tags",
    },
    {
      id: 4,
      name: "David Thompson",
      location: "Toronto, Canada",
      rating: 5,
      image: "/images/customer4.jpg",
      text: "Love the sticker collection! Perfect for my journal and scrapbooking projects. The colors are vibrant and they stick really well. Highly recommend this shop!",
      product: "Custom Sticker Collection",
    },
    {
      id: 5,
      name: "Priya Sharma",
      location: "Mumbai, India",
      rating: 5,
      image: "/images/customer5.jpg",
      text: "Incredible selection and quality! I ordered multiple sets for my boutique and my customers are thrilled. The attention to detail is remarkable. Five stars!",
      product: "Handcrafted Envelopes",
    },
    {
      id: 6,
      name: "James Wilson",
      location: "Sydney, Australia",
      rating: 5,
      image: "/images/customer6.jpg",
      text: "These products are worth every penny! The eco-friendly materials are a huge plus. Perfect for my business correspondence. Professional and beautiful!",
      product: "Eco-friendly Kraft Envelopes",
    },
  ];

  // ---------------- Handlers ----------------
  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const getVisibleTestimonials = (): Testimonial[] => {
    const visible: Testimonial[] = [];
    for (let i = 0; i < 3; i++) {
      visible.push(testimonials[(currentIndex + i) % testimonials.length]);
    }
    return visible;
  };

  return (
    <section className="relative py-16 bg-gradient-to-br from-red-50 via-pink-50 to-white overflow-hidden w-full">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-pink-200 rounded-full opacity-20 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-red-200 rounded-full opacity-20 blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent">
            What Our Customers Say
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Join thousands of happy customers who love our handcrafted products
          </p>
        </div>

        {/* Desktop View - 3 Cards */}
        <div className="hidden md:grid md:grid-cols-3 gap-6 mb-8">
          {getVisibleTestimonials().map((testimonial, index) => (
            <div
              key={testimonial.id}
              className={`bg-white rounded-2xl shadow-xl p-6 transform transition-all duration-300 hover:scale-105 ${
                index === 1 ? "md:scale-105 md:shadow-2xl" : ""
              }`}
            >
              <div className="flex items-center mb-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-400 to-pink-400 flex items-center justify-center text-white text-2xl font-bold mr-4">
                  {testimonial.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.location}</p>
                </div>
              </div>

              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} size={18} className="fill-red-500 text-red-500" />
                ))}
              </div>

              <Quote className="text-pink-300 mb-2" size={32} />

              <p className="text-gray-700 mb-4 leading-relaxed">{testimonial.text}</p>

              <div className="pt-4 border-t border-gray-200">
                <p className="text-sm text-red-500 font-semibold">
                  Purchased: {testimonial.product}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View - Single Card */}
        <div className="md:hidden mb-8">
          <div className="bg-white rounded-2xl shadow-xl p-6">
            <div className="flex items-center mb-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-400 to-pink-400 flex items-center justify-center text-white text-2xl font-bold mr-4">
                {testimonials[currentIndex].name.charAt(0)}
              </div>
              <div>
                <h4 className="font-bold text-gray-800">{testimonials[currentIndex].name}</h4>
                <p className="text-sm text-gray-500">{testimonials[currentIndex].location}</p>
              </div>
            </div>

            <div className="flex mb-3">
              {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                <Star key={i} size={18} className="fill-red-500 text-red-500" />
              ))}
            </div>

            <Quote className="text-pink-300 mb-2" size={32} />

            <p className="text-gray-700 mb-4 leading-relaxed">{testimonials[currentIndex].text}</p>

            <div className="pt-4 border-t border-gray-200">
              <p className="text-sm text-red-500 font-semibold">
                Purchased: {testimonials[currentIndex].product}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Buttons */}
        <div className="flex items-center justify-center gap-4">
          <button
            onClick={prevTestimonial}
            className="bg-white p-3 rounded-full shadow-lg hover:bg-gradient-to-r hover:from-red-500 hover:to-pink-500 hover:text-white transition-all duration-300 transform hover:scale-110"
          >
            <ChevronLeft size={24} />
          </button>

          {/* Dots Indicator */}
          <div className="flex gap-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex
                    ? "bg-gradient-to-r from-red-500 to-pink-500 w-8"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
              ></button>
            ))}
          </div>

          <button
            onClick={nextTestimonial}
            className="bg-white p-3 rounded-full shadow-lg hover:bg-gradient-to-r hover:from-red-500 hover:to-pink-500 hover:text-white transition-all duration-300 transform hover:scale-110"
          >
            <ChevronRight size={24} />
          </button>
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent mb-2">
              10K+
            </div>
            <p className="text-gray-600 font-semibold">Happy Customers</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent mb-2">
              5.0
            </div>
            <p className="text-gray-600 font-semibold">Average Rating</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent mb-2">
              50K+
            </div>
            <p className="text-gray-600 font-semibold">Products Sold</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-red-600 to-pink-600 bg-clip-text text-transparent mb-2">
              98%
            </div>
            <p className="text-gray-600 font-semibold">Customer Satisfaction</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
