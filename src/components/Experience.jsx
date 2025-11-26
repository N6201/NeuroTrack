import React from "react";
import hematologist from "../public/blood.jpg"
import cardiologist from "../public/Heart.jpg"
import surgeon from "../public/surgery.jpg"
import dentist from "../public/Teeth.jpg"
import neurologist from "../public/brain.jpg"
import ophthalmologist from "../public/eye.jpg"
import psychiatry from "../public/psychic.jpg"
function Experience() {
  const cardItem = [
    {
      id: 1,
      logo: surgeon,
      name: "Surgeon",
    },
    {
        id: 2,
      logo: dentist,
      name: "Dentist",
    },
    {
      id: 3,
      logo: neurologist,
      name: "Neurologist",
    },
    {
      id: 4,
      logo: ophthalmologist,
      name: "Ophthalmologist",
    },
    {
      id: 5,
      logo: cardiologist,
      name: "Cardiologist",
    },
    {
      id: 6,
      logo: hematologist,
      name: "Hematologist",
    },
    {
      id: 7,
      logo: psychiatry,
      name: "Psychiatry",
    },
  ];
  return (
    <div
      name="Experience"
      className="container px-4 mx-auto my-16 max-w-screen-2xl md:px-20"
    >
      <div>
        <h1 className="mb-5 text-3xl font-bold">Experiance</h1>
        <p className="">
          I've more than 2 years of experiance in below technologies.t NeuroTrack, we believe that 
          the best technology feels effortless. That’s why our frontend is designed to deliver a smooth, 
          intuitive, and engaging experience powered by artificial intelligence
        </p>
        <div className="grid grid-cols-2 my-3 md:grid-cols-5 gap-7">
          {cardItem.map(({ id, logo, name }) => (
            <div
              className=" flex flex-col items-center justify-center border-[2px] rounded-full md:w-[200px] md:h-[200px] shadow-md p-1 cursor-pointer hover:scale-110 duration-300"
              key={id}
            >
              <img src={logo} className="w-[150px] rounded-full" alt="" />
              <div>
                <div className="">{name}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Experience;
