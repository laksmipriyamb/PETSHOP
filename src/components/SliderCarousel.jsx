import React, { useState, useEffect } from "react";
import { RiArrowLeftSLine, RiArrowRightSLine } from "react-icons/ri";

function SliderCarousel() {
    const images = [
        "/dog3.png",
        "/bird1.png",
        "/rabbit1.png",
        "/cat1.png",
        "/fish1.png",
        "/hamster1.png",
    ];

    const [index, setIndex] = useState(0);

    const nextSlide = () => {
        setIndex((prev) => (prev + 1) % images.length);
    };

    const prevSlide = () => {
        setIndex((prev) => (prev - 1 + images.length) % images.length);
    };


    const [fade, setFade] = useState(true);

    useEffect(() => {
        setFade(false);
        const timeout = setTimeout(() => setFade(true), 50);
        return () => clearTimeout(timeout);
    }, [index]);
    // Auto-slide every 3 sec
    useEffect(() => {
        const interval = setInterval(nextSlide, 3000);
        return () => clearInterval(interval);
    }, []);

    const getImage = (offset) => {
        return images[(index + offset + images.length) % images.length];
    };
    return (
        <div className="w-full flex flex-col sm:flex-row justify-center items-center gap-4 py-6 relative">

            {/* Left Button */}
            <button
                onClick={prevSlide}
                className="text-lg sm:text-xl px-2 sm:px-3 py-1 text-gray-800/75 rounded-md hover:scale-110 transition"
            >
                <RiArrowLeftSLine />
            </button>

            {/* Main Carousel */}
            <div className="flex justify-center items-center w-full sm:w-[70%] relative px-2">

                {/* Left preview image */}
                <img
                    src={getImage(-1)}
                    alt="prev"
                    className="
                        w-[18%] sm:w-[10%]
                        h-[80px] sm:h-[140px]
                        object-cover rounded-md opacity-90
                    "
                    style={{
                        transform: "translateX(-15px)",
                        transition: "0.5s",
                    }}
                />

                {/* Main image */}
                <img
                    src={images[index]}
                    alt="main"
                    className={`w-[50%] sm:w-[20%] h-[180px] sm:h-[350px] object-cover rounded-xl 
    ${fade ? "opacity-100" : "opacity-0"}`}
                    style={{
                        transition: "opacity 0.6s ease-in-out, transform 0.6s ease",
    opacity: 1,
    transform: "scale(1)"
                    }}
                />

                {/* Right preview image */}
                <img
                    src={getImage(1)}
                    alt="next"
                    className="
                        w-[18%] sm:w-[10%]
                        h-[80px] sm:h-[140px]
                        object-cover rounded-md opacity-90
                    "
                    style={{
                        transform: "translateX(15px)",
                        transition: "0.5s",
                    }}
                />
            </div>

            {/* Right Button */}
            <button
                onClick={nextSlide}
                className="text-lg sm:text-xl px-2 sm:px-3 py-1 text-gray-800/75 rounded-md hover:scale-110 transition"
            >
                <RiArrowRightSLine />
            </button>
        </div>
    )
}

export default SliderCarousel