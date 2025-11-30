import React from "react";
import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <div className="md:mx-10">
      <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm ">
        {/* Left section */}
        <div className="mb-5">
          <img src={assets.logo}  />
          <p className="max-w-md text-gray-600 leading-6 mt-4">
            Prescripto is your trusted platform to easily book appointments with
            experienced doctors across multiple specialties. We help you connect
            with healthcare professionals in just a few clicks, ensuring
            convenient and reliable medical support.
          </p>
        </div>

        {/* Centre section*/}
        <div>
          <p className="text-xl font-medium mb-5">COMPANY</p>
          <ul className=" flex-col gap-2 text-color-gray-800">
            <li>Home</li>
            <li>About US</li>
            <li>Contact</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        {/* right section */}
        <div>
          <p className="text-xl font-medium mb-5">GET IN TOUCH</p>
          <ul className=" flex-col gap-2 text-color-gray-800">
            <li>+91 1234456789</li>
            <li>salil@google.com</li>
          </ul>
        </div>
      </div>
      {/* Bottom section */}
      <div>
        <hr />
        <p className="py-5 text-sm text-center">
          Copyright 2025@ Prescripto - All right reserved
        </p>
      </div>
    </div>
  );
};

export default Footer;
