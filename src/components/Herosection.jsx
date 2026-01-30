import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";

import Image1 from "../assets/Image/Laptop/18.jpg";
import Image2 from "../assets/Image/Laptop/25.jpg";
import Image3 from "../assets/Image/Laptop/19.jpg";
import Image4 from "../assets/Image/Laptop/21.jpg";
import Image5 from "../assets/Image/Laptop/29.jpg";
import Image6 from "../assets/Image/Laptop/23.jpg";
import Image7 from "../assets/Image/Laptop/24.jpg";
import Image8 from "../assets/Image/Laptop/27.jpg";

const heroData = [
  { image: Image1, title: "Headphones", price: 99 },
  { image: Image2, title: "Desktop Computers", price: 799 },
  { image: Image3, title: "Laptop", price: 499 },
  { image: Image4, title: "Laptop", price: 520 },
  { image: Image5, title: "Laptop", price: 550 },
  { image: Image6, title: "Laptop", price: 530 },
  { image: Image7, title: "Laptop", price: 600 },
  { image: Image8, title: "Laptop", price: 480 },
];

function HeroSection() {
  const navigate = useNavigate();
  const sliderRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) =>
        prev === heroData.length - 1 ? 0 : prev + 1
      );
    }, 5000); // 10 seconds

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.scrollTo({
        left: sliderRef.current.offsetWidth * currentIndex,
        behavior: "smooth",
      });
    }
  }, [currentIndex]);

  const handleBuyNow = (item) => {
    navigate("/buy", {
      state: { image: item.image, name: item.title, price: item.price },
    });
  };

  return (
    <div
      ref={sliderRef}
      className="w-full flex snap-x snap-mandatory overflow-x-auto scrollbar-hide
                 h-[400px] sm:h-[450px] md:h-[500px] lg:h-[550px] xl:h-[600px]"
    >
      {heroData.map((item, index) => (
        <div
          key={index}
          className="relative flex-shrink-0 snap-start w-full flex items-center justify-center"
          style={{
            backgroundImage: `url(${item.image})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        >
          {/* Overlay */}

        </div>
      ))}
    </div>
  );
}

export default HeroSection;
