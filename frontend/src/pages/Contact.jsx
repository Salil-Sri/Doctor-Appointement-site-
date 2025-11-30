import React from "react";
import { assets } from "../assets/assets";

const Contact = () => {
  return (
    <div>
      <h1 className="text-center text-2xl text-gray-700">CONTACT US</h1>
      <div className="flex flex-col md:flex-row gap-12 justify-center py-10">
        <div>
          <img src={assets.contact_image} className="w-full md:max-w-[360px]" />
        </div>
        <div>
          <b>Our Office</b>
          <p>House No. 42, Pocket B-7,</p>
          <p>Sector 3, Rohini,</p>
          <p>tel-(415) 345-518-475</p>
          <p>email-salil@google.com</p>
          <br />
          <br />
          <p>New Delhi – 110085,</p>
          <p>Delhi, India</p>
          <br />
          <b>Careers at Prescripto</b>
          <p>Learn about our teams and job openings</p>
          <button className="border border-gray-700 text-white bg-gray-600 mt-8 h-10 px-10 text-center hover:text-gray-800 hover:bg-white">
            Explore Jobs
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;
