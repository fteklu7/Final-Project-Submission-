import React, { useState } from "react";
import "../App.css";

// Carousel from the case study. The slides come in through the items prop,
// so the same component is used on the Home page and the Orthodox page.
const Carousel = ({ items }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  // % items.length makes it wrap back to the first slide after the last one
  const nextSlide = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % items.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prevIndex) => (prevIndex - 1 + items.length) % items.length
    );
  };

  return (
    <div className="carousel relative w-full overflow-hidden rounded-lg shadow-lg">
      <div
        className="flex transition-transform duration-300"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {items.map((item, index) => (
          <div key={index} className="w-full flex-shrink-0 relative">
            <div className="img-fallback">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-64 object-cover"
                // if the image file is missing, hide it and show the colored background
                onError={(e) => (e.target.style.visibility = "hidden")}
              />
            </div>
            {/* on mobile the caption sits under the image, on bigger screens it goes on top */}
            <div className="sm:absolute bottom-0 left-0 right-0 bg-gray-900 sm:bg-black sm:bg-opacity-60 text-white p-4">
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="text-sm md:text-base">{item.description}</p>
            </div>
          </div>
        ))}
      </div>

      <button
        onClick={prevSlide}
        className="absolute top-28 sm:top-48 left-2 bg-black bg-opacity-50 text-white text-2xl px-3 py-1 rounded-full hover:bg-opacity-80"
        aria-label="Previous slide"
      >
        &#8249;
      </button>
      <button
        onClick={nextSlide}
        className="absolute top-28 sm:top-48 right-2 bg-black bg-opacity-50 text-white text-2xl px-3 py-1 rounded-full hover:bg-opacity-80"
        aria-label="Next slide"
      >
        &#8250;
      </button>

      {/* little dots under the slides to show which one you're on */}
      <div className="flex justify-center gap-2 py-3 bg-white">
        {items.map((item, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`w-3 h-3 rounded-full ${
              index === currentIndex ? "bg-green-700" : "bg-gray-300"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Carousel;
