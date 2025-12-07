import React from "react";
import {
  FaFacebook,
  FaInstagram,
  FaPhone,
  FaPinterest,
  FaTiktok,
  FaYoutube,
} from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { GiButterflyFlower } from "react-icons/gi";
import { PiDotsThreeOutlineBold } from "react-icons/pi";
import { TbMail } from "react-icons/tb";

function Footer() {
  return (
    <div
      className="py-6 px-4 mt-8 text-white bg-[url('https://i.pinimg.com/1200x/de/ca/ec/decaec06fa469d405b3bcc6041d642b4.jpg')] bg-cover bg-top bg-fixed"
    >
     <div className="bg-gray-950/80 py-3 px-3">
        {/* Title */}
        <h1 className="text-center text-xl sm:text-2xl font-semibold flex justify-center items-center gap-2 mb-6">
          <PiDotsThreeOutlineBold className="text-white text-2xl" />
          Contact us
          <PiDotsThreeOutlineBold className="text-white text-2xl" />
        </h1>
  
        {/* GRID SECTION */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 text-center lg:text-left">
  
          {/* Phone */}
          <div className="flex flex-col items-center text-center">
            <FaPhone className="text-4xl mb-2" />
            <p className="text-lg">+91 9864**0837</p>
          </div>
  
          {/* Company Links */}
          <div>
            <h5 className="text-lg font-semibold mb-2">Company</h5>
            <a className="block hover:underline" href="#">About us</a>
            <a className="block hover:underline" href="#">Blog</a>
  
            <h5 className="text-lg font-semibold mt-4 mb-2">Support</h5>
            <a className="block hover:underline" href="#">Contact us</a>
            <a className="block hover:underline" href="#">Help</a>
            <a className="block hover:underline" href="#">Premium membership</a>
          </div>
  
          {/* Designs */}
          <div>
            <h5 className="text-lg font-semibold mb-2">CATEGORIES</h5>
            <a className="block hover:underline" href="#">Dogs</a>
            <a className="block hover:underline" href="#">Cats</a>
            <a className="block hover:underline" href="#">Birds</a>
            <a className="block hover:underline" href="#">Hamsters</a>
            <a className="block hover:underline" href="#">Fishes</a>
            <a className="block hover:underline" href="#">Rabbits</a>
          </div>
  
          {/* Email */}
          <div className="flex flex-col items-center text-center">
            <TbMail className="text-4xl mb-2" />
            <p className="text-lg">info@petpawio.com</p>
          </div>
        </div>
  
        {/* SOCIAL + LOGO SECTION */}
        <div className="flex flex-wrap justify-end lg:justify-end items-center gap-4 mt-8 px-4">
  
          <img width={'40px'} src="logo.png" alt="" />
  
          <h4
            className="text-white text-4xl font-medium"
            style={{ fontFamily: '"Italianno", cursive' }}
          >
            Pet Pawio
          </h4>
  
          <div className="flex gap-3">
            <FaFacebook className="text-2xl cursor-pointer hover:text-gray-300" />
            <FaInstagram className="text-2xl cursor-pointer hover:text-gray-300" />
            <FaXTwitter className="text-2xl cursor-pointer hover:text-gray-300" />
          </div>
        </div>
     </div>
    </div>
  );
}

export default Footer;
