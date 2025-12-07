import React, { useState } from "react";
import SliderCarousel from "../components/SliderCarousel";
import MovingRow from "../components/MovingRow";
import Footer from "../components/Footer";

function Home() {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const { clientX, clientY } = e;

    const maxRotate = 70; // increase for more rotation

    const rotateY = ((clientX / window.innerWidth) * 2 - 1) * maxRotate;
    const rotateX = -((clientY / window.innerHeight) * 2 - 1) * maxRotate;

    setRotation({ x: rotateX, y: rotateY });
  };

  const images = [
    "/dogpaw.png",
    "/dogpaw.png",
    "/catpaw.png",
    "/dogpaw.png",
    "/birdpaw1.png",
    "/birdpaw2.png",
    "/catpaw.png"
  ];

  // Random positions for scattering
  const scatterPositions = [
    { top: "10%", left: "10%" },
    { top: "25%", left: "80%" },
    { top: "60%", left: "6%" },
    { top: "80%", left: "50%" },
    { top: "7%", left: "55%" },
    { top: "45%", left: "20%" },
    { top: "60%", left: "78%" }
  ];







  return (
    <div style={{ height: '750px' }} className='bg-[url(/homebg1.jpg)] bg-cover bg-center bg-fixed'>
      <div style={{ height: '750px', backgroundColor: 'rgba(0,0,0,0.8)' }} className='w-full'>Home</div>
      <div className="my-5">
        <div
          className="relative w-full h-[700px] overflow-hidden rounded-xl "
          onMouseMove={handleMouseMove}
        >
          {/* Scattered Images */}
          {images.map((src, index) => (
            <img
              key={index}
              src={src}
              width={'5%'}
              className="absolute object-cover rounded-lg shadow-xl transition-transform duration-300 ease-out"
              style={{
                top: scatterPositions[index].top,
                left: scatterPositions[index].left,
                transform: `
              rotateX(${rotation.x}deg)
              rotateY(${rotation.y}deg)
              scale(1.1)
            `,
                perspective: "1000px",
                background: "none",  // no background
                boxShadow: "none",   // remove shadow
                opacity: '80%'
              }}
            />
          ))}

          {/* Center Content */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
            <h1 className="text-4xl font-bold text-gray-800 drop-shadow-md" style={{ fontFamily: '"Caveat", cursive' }}>
              Welcome to Pet Pawio!!!
            </h1>
            <SliderCarousel />

            
          </div>
        </div>
      </div>
      <MovingRow/>
      <Footer/>
    </div>
  )
}

export default Home