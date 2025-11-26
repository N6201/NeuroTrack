import React from "react";
import hematologist from "../public/blood.jpg"
import cardiologist from "../public/Heart.jpg"
import surgeon from "../public/surgery.jpg"
import dentist from "../public/Teeth.jpg"
import neurologist from "../public/brain.jpg"
import ophthalmologist from "../public/eye.jpg"
function PortFolio() {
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
  ];
  return (
    <div
      name="Portfolio"
      className="container px-4 mx-auto mt-10 max-w-screen-2xl md:px-20"
    >
      <div>
        <h1 className="mb-5 text-3xl font-bold">PortFolio</h1>
        <div className="grid grid-cols-1 gap-3 my-5 md:grid-cols-4">
          {cardItem.map(({ id, logo, name }) => (
            <div
              className="md:w-[300px] md:h-[300px] border-[2px] rounded-lg shadow-lg p-1 cursor-pointer hover:scale-110 duration-300"
              key={id}
            >
              <img
                src={logo}
                className="w-[120px] h-[120px] p-1 rounded-full border-[2px]"
                alt=""
              />
              <div>
                <div className="px-2 mb-2 text-xl font-bold">{name}</div>
                <p className="px-2 text-gray-700">
             Click on Buttons to see details
                </p>
              </div>
              <div className="justify-around px-6 py-4 space-x-3 ">
                <button className="px-4 py-2 font-bold text-white bg-blue-500 rounded hover:bg-blue-700">
                  Certificate
                </button>
                <button className="px-4 py-2 font-bold text-white bg-green-500 rounded hover:bg-green-700">
                  Awards
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PortFolio;
