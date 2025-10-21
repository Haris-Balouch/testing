import React, { useState } from "react";
import {
  FaAddressCard,
  FaArrowLeft,
  FaBars,
  FaBell,
  FaBolt,
  FaBullseye,
} from "react-icons/fa";
import {
  FaBagShopping,
  FaCircleUser,
  FaComment,
  FaGear,
  FaLock,
  FaRightFromBracket,
} from "react-icons/fa6";

const SideBar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center border border-gray-300 bg-gray-100 relative">
      <div className="flex items-center gap-3 relative p-4">
        <div
          className="p-2 bg-slate-200 rounded cursor-pointer hover:bg-slate-300 transition"
          onClick={() => setOpen(!open)}
        >
          <FaBars className="text-gray-700 text-xl" />
        </div>

        <div
          className={`absolute top-14 mt-3 left-0 bg-gray-200 border border-gray-300 rounded shadow flex flex-col gap-6 overflow-hidden transition-all duration-[1000ms] ease-in-out ${
            open ? "w-60 p-3 opacity-100" : "w-[60px] p-3 opacity-100"
          }`}
        >
          <div className="flex items-center gap-4 p-2 hover:bg-gray-300 rounded-md transition cursor-pointer">
            <FaCircleUser className="text-xl" />
            {open && <span>My Profile</span>}
          </div>
          <div className="flex items-center gap-4 p-2 hover:bg-gray-300 rounded-md transition cursor-pointer">
            <FaAddressCard className="text-xl" />
            {open && <span>About Us</span>}
          </div>
          <div className="flex items-center gap-4 p-2 hover:bg-gray-300 rounded-md transition cursor-pointer">
            <FaBagShopping className="text-xl" />
            {open && <span>My Order</span>}
          </div>
          <div className="flex items-center gap-4 p-2 hover:bg-gray-300 rounded-md transition cursor-pointer">
            <FaComment className="text-xl" />
            {open && <span>Messages</span>}
          </div>
          <div className="flex items-center gap-4 p-2 hover:bg-gray-300 rounded-md transition cursor-pointer">
            <FaBullseye className="text-xl" />
            {open && <span>My Goal</span>}
          </div>
          <div className="flex items-center gap-4 p-2 hover:bg-gray-300 rounded-md transition cursor-pointer">
            <FaGear className="text-xl" />
            {open && <span>Setting</span>}
          </div>

          <div className="border border-gray-400 my-2"></div>

          <div className="flex items-center gap-4 p-2 hover:bg-gray-300 rounded-md transition cursor-pointer">
            <FaArrowLeft className="text-xl" />
            {open && <span>Back To Site</span>}
          </div>
          <div className="flex items-center gap-4 p-2 hover:bg-gray-300 rounded-md transition cursor-pointer">
            <FaLock className="text-xl" />
            {open && <span>Change Password</span>}
          </div>
          <div className="flex items-center gap-4 p-2 hover:bg-gray-300 rounded-md transition cursor-pointer">
            <FaRightFromBracket className="text-xl" />
            {open && <span>Log Out</span>}
          </div>
        </div>

        <div className="text-lg font-semibold text-gray-800">Dashboard</div>
      </div>

      <div className="flex items-center gap-3 text-lg p-4">
        <div className="p-2 bg-gray-200 rounded-lg hover:bg-gray-400 cursor-pointer transition">
          <FaBolt className="text-yellow-400" />
        </div>
        <div className="p-2 bg-gray-200 rounded-lg hover:bg-gray-400 cursor-pointer text-yellow-500 transition">
          <FaBell />
        </div>
        <div className="p-2 bg-blue-400 rounded-full hover:bg-gray-400 transition cursor-pointer">
          <FaCircleUser className="text-white" />
        </div>
      </div>
    </nav>
  );
};

export default SideBar;
