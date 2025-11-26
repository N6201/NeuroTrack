import React from "react";

import pic from "../public/profile.jpg"


import { FaSquareFacebook } from "react-icons/fa6";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { FaTelegram } from "react-icons/fa6";

import { LiaTeethOpenSolid } from "react-icons/lia";
import { FaHeartPulse } from "react-icons/fa6";
import { FaRegEye } from "react-icons/fa";
import { PiBrain } from "react-icons/pi";


import { ReactTyped } from "react-typed";

function Home() {
  return (
    <>
      <div
        name="Home"
        className="container px-4 mx-auto max-w-screen-2xl md:px-20 my-28"
      >
        <div className="flex flex-col md:flex-row">
          <div className="order-2 mt-12 space-y-2 md:w-1/2 md:mt-24 md:order-1">
            <span className="text-xl">Welcome In My Feed</span>
            <div className="flex space-x-1 text-2xl md:text-4xl">
              <h1>Hello, I'm a</h1>
              {/* <span >Developer</span> */}
              <ReactTyped
                className="font-bold text-red-700"
                strings={["NeuroTrack", "AI powered", "Frontend" , "Web Application"]}
                typeSpeed={40}
                backSpeed={50}
                loop={true}
              />
            </div>
            <br />
            <p className="text-sm text-justify md:text-md">
              NeuroTrack is an innovative AI-powered frontend web application designed to help individuals and organizations 
              unlock the full potential of cognitive performance and digital intelligence. Built on advanced machine
               learning and neuroscience-inspired algorithms, NeuroTrack provides personalized insights, smart tracking,
                and adaptive solutions that evolve with your needs
            </p>
            <br />
            {/* social media icons */}
            <div className="flex flex-col items-center justify-between space-y-6 md:flex-row md:space-y-0">
              <div className="space-y-2 ">
                <h1 className="font-bold text-center ">Available on</h1>
                <ul className="flex space-x-5">
                  <li>
                    <a href="https://www.facebook.com/" target="_blank">
                      <FaSquareFacebook className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a href="https://www.linkedin.com/" target="_blank">
                      <FaLinkedin className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a href="https://www.youtube.com/" target="_blank">
                      <IoLogoYoutube className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a href="https://t.me/" target="_blank">
                      <FaTelegram className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                </ul>
              </div>
              <div className="space-y-2 ">
                <h1 className="font-bold text-center">Currently working on</h1>
                <div className="flex space-x-5">
                  <LiaTeethOpenSolid className="text-2xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px] cursor-pointer" />
                  <FaHeartPulse className ="text-2xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px] cursor-pointer" />
                  < FaRegEye className ="text-2xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px] cursor-pointer" />
                  <PiBrain className="text-2xl md:text-3xl hover:scale-110 duration-200 rounded-full border-[2px] cursor-pointer" />
                </div>
              </div>
            </div>
          </div>
          <div className="order-1 mt-8 md:w-1/2 md:ml-48 md:mt-20">
            <img
              src={pic}
              className="rounded-full md:w-[450px] md:h-[450px]"
              alt=""
            />
          </div>
        </div>
      </div>

      <hr />
    </>
  );
}

export default Home;
