import React from "react";
import Image from "next/image";
import icon from "../../public/icon.jpeg";

const cardItems = [
  {
    title: "Image",
    badge: "New",
    description: "Lorem ipsum dolor sit amet consectetur adipisicing elit.",
    action: "Open",
  },
  {
    title: "Video",
    badge: "Hot",
    description: "Upload and manage video content easily.",
    action: "Watch",
  },
  {
    title: "Document",
    badge: "New",
    description: "Store and share documents securely.",
    action: "Read",
  },
  {
    title: "Music",
    badge: "New",
    description: "Stream your favorite music anytime.",
    action: "Play",
  },
  {
    title: "Music",
    badge: "New",
    description: "Stream your favorite music anytime.",
    action: "Play",
  },
  {
    title: "Music",
    badge: "New",
    description: "Stream your favorite music anytime.",
    action: "Play",
  },
  {
    title: "Music",
    badge: "New",
    description: "Stream your favorite music anytime.",
    action: "Play",
  },
  {
    title: "Music",
    badge: "New",
    description: "Stream your favorite music anytime.",
    action: "Play",
  },
  {
    title: "Music",
    badge: "New",
    description: "Stream your favorite music anytime.",
    action: "Play",
  },
];

const Card = () => {
  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-6">Generate</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
        {cardItems.map((item, index) => (
          <div
            key={index}
            className="flex items-center gap-4 p-4 rounded-lg shadow hover:shadow-lg transition "
          >
            {/* Icon */}
            <Image src={icon} alt="icon" width={50} height={50} />

            {/* Content */}
            <div className="flex justify-between w-full">
              <div>
                <h2 className="font-semibold">
                  {item.title}{" "}
                  <span className="bg-amber-400 text-xs rounded-full px-3 py-1 ml-2">
                    {item.badge}
                  </span>
                </h2>
                <p className="text-sm text-gray-600">{item.description}</p>
              </div>
              <div className=" rounded-md py-2 px-8  text-sm font-medium items-center flex justify-center cursor-pointer hover:bg-gray-200">
                {item.action}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Card;
