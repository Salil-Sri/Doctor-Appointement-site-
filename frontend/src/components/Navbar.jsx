import React, { use, useState } from "react";
import { assets } from "../assets/assets";
import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();

  const [showMenu, setShowMenu] = useState(false);
  const [token, settoken] = useState(true);
  return (
    <div className="flex items-center justify-between text-sm py-4 mb-5 border-b border-b-gray-500">
      <img src={assets.logo} className="w-44 cursor-pointer" />
      <ul className="hidden md:flex items-start gap-5 font-medium cursor-pointer">
        <NavLink to="/">
          <li className="py-1">HOME</li>
          <hr className=" hidden border-none outline-none h-0.5 bg-[#5f6FFF] w-3/5 m-auto" />
        </NavLink>

        <NavLink to="/doctors">
          <li className="py-1">All DOCTORS</li>
          <hr className=" hidden border-none outline -none h-0.5 bg-[#5f6FFF] w-3/5 m-auto" />
        </NavLink>

        <NavLink to="/about">
          <li className="py-1">ABOUT</li>
          <hr className=" hidden border-none outline-none h-0.5 bg-[#5f6FFF] w-3/5 m-auto" />
        </NavLink>

        <NavLink to="/contact">
          <li className="py-1">CONTACT</li>
          <hr className="hidden border-none outline-none h-0.5 bg-[#5f6FFF] w-3/5 m-auto" />
        </NavLink>
      </ul>

      <div className="flex items-center gap-4">
        {token ? (
          <div className="flex items-center gap-2 cursor-pointer group relative">
            <img src={assets.profile_pic} alt="" className="w-8 rounded-full" />
            <img src={assets.dropdown_icon} alt="" className="w-2.5" />
            <div className="absolute top-0 right-0 pt-14 text-base font-medium z-20 text-gray-600 hidden group-hover:block">
              <div className="min-w-48 flex flex-col gap-3 bg-stone-100 p-4 rounded-lg shadow-lg">
                <p
                  className="hover:text-black cursor-pointer"
                  onClick={() => {
                    navigate("/my-profile");
                  }}
                >
                  My Profile
                </p>
                <p
                  className="hover:text-black cursor-pointer"
                  onClick={() => {
                    navigate("/my-appointements");
                  }}
                >
                  My Appointements
                </p>
                <p
                  className="hover:text-black cursor-pointer"
                  onClick={() => settoken(false)}
                >
                  Logout
                </p>
              </div>
            </div>
          </div>
        ) : (
          <button
            onClick={() => navigate("/login")}
            className="bg-[#5f6FFF] text-white px-8 py-3 rounded-full font-light hidden md:block"
          >
            Create Account
          </button>
        )}
        <img
          onClick={() => setShowMenu(true)}
          className="w-6 md:hidden"
          src={assets.menu_icon}
        />
        {/*----Mobile Menu------- */}
        <div
          className={`${
            showMenu ? "fixed w-full" : "h-0 w-0"
          } md:hidden right-0 top-0 bottom-0 z-20 overflow-hidden bg-white transition-all `}
        >
          <div className="flex items-center justify-between px-5 py-6">
            <img className="w-36" src={assets.logo} alt="" />
            <img
              className="w-7"
              onClick={() => setShowMenu(false)}
              src={assets.cross_icon}
              alt=""
            />
          </div>
          <ul className="flex flex-col items-center gap-2 mt-5 px-5 text-lg font-medium">
            <NavLink className='px-4 py-2 rounded inline-block' onClick={()=>setShowMenu(false)} to="/">Home</NavLink>
            <NavLink className='px-4 py-2 rounded inline-block' onClick={()=>setShowMenu(false)} to="/doctors">ALL DOCTORS</NavLink>
            <NavLink className='px-4 py-2 rounded inline-block' onClick={()=>setShowMenu(false)} to="/about">ABOUT</NavLink>
            <NavLink className='px-4 py-2 rounded inline-block' onClick={()=>setShowMenu(false)} to="/contact">CONTACT</NavLink>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
