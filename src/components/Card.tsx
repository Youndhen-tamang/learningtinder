"use client";
import { useState } from "react";
import Image from "next/image";
import { IUser } from "@/models/user.model";


export interface useracard {
  name:string,
  age:number,
  bio:string,
  skillsNeeded:string[],
  skillsOffered:string[],
  image:string,

}
export default function Card({name,age,bio,skillsNeeded,skillsOffered,image}:useracard) {
  const [open, setOpen] = useState(false);

  const person = {
    name: "Adam Smith",
    age: 21,
    bio: `Passionate learner who loves exploring new ideas, AI, and design. 
    Looking to connect with curious minds and share knowledge. 
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. 
    Sed commodo sem sit amet augue porttitor, et blandit neque pulvinar.`,
    skillsOffered: ["JavaScript", "React", "UI/UX Design"],
    skillsToLearn: ["Machine Learning", "Data Science", "TypeScript"],
    image: "/images/1.png",
  };

  return (
    <>
      {/* Card */}
          <div
          onClick={()=>{setOpen(true)}}
            className="bg-white shadow-lg rounded-2xl p-6 transition transform hover:-translate-y-2 hover:shadow-2xl"
          >
            {/* Image */}
            <img
              src={image}
              alt={name}
              className="w-full h-56 object-cover rounded-xl mb-4"
            />

            {/* Name + Age */}
            <h2 className="text-xl font-semibold">{name}, {age}</h2>

            {/* Bio */}
            <p className="text-gray-600 text-sm mt-2">{bio}</p>

            {/* Skills Offered */}
            <div className="mt-4">
              <h3 className="font-semibold text-indigo-600 text-sm">Skills Offered</h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {skillsOffered.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Skills Needed */}
            <div className="mt-4">
              <h3 className="font-semibold text-pink-600 text-sm">Skills Needed</h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {skillsNeeded.map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 bg-pink-100 text-pink-700 text-xs rounded-full"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </div>

      {/* Popup / Modal */}
      {open && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 px-4">
          <div className="bg-white w-full max-w-5xl max-h-[90vh] rounded-2xl relative shadow-2xl overflow-y-auto p-6">
            {/* Close button */}
            <button
              onClick={() => setOpen(false)}
              className="absolute top-5 right-5 text-gray-500 hover:text-black text-3xl z-50"
            >
              ✕
            </button>

            {/* Image */}
            <div className="relative w-[90%] mx-auto h-[400px] sm:h-[500px] md:h-[650px] rounded-xl overflow-hidden">
              <Image
                src={image}
                alt="Profile Image"
                fill
                className="object-cover"
              />
            </div>

            {/* Skills Offered */}
            <div className="mt-6">
              <h1 className="text-xl font-medium mb-4 text-center">
                {name}
              </h1>
              <h3 className="text-lg font-semibold text-gray-800">
                Skills Offered
              </h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {skillsOffered.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Skills to Learn */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-800">
                Skills to Learn
              </h3>
              <div className="flex flex-wrap gap-2 mt-2">
                {skillsNeeded.map((skill, i) => (
                  <span
                    key={i}
                    className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* Other Information */}
            <div className="mt-6">
              <h3 className="text-lg font-semibold text-gray-800">About</h3>
              <p className="mt-2 text-gray-600 text-sm leading-relaxed">
                {bio}
              </p>
              <p className="mt-2 text-gray-600 text-sm">Age: {age}</p>
            </div>

            {/* Like Button */}
            <button className="mt-6 w-full bg-black hover:bg-gary-800 text-white py-3 rounded-full font-semibold text-lg transition ">
              Like Profile
            </button>
          </div>
        </div>
      )}
    </>
  );
}
