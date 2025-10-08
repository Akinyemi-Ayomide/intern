import Image from "next/image";
import React from "react";
import logo from "../../public/icon.jpeg";

const Gallery = () => {
  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between p-4">
        <h1 className="text-xl font-bold">Gallery</h1>
        <div className="flex gap-4">
          <h1 className="cursor-pointer">Legal</h1>
          <span>/</span>
          <h1 className="cursor-pointer">Price</h1>
        </div>
      </div>

      {/* Body */}
      <div className="flex flex-row justify-between bg-gray-400 items-center gap-4 px-4 py-6 mx-4``">
        <div>
          <Image
            src={logo}
            alt="Gallery logo"
            width={50}
            height={50}
            className="rounded-lg"
          />
          <h1 className="font-semibold">Krea AI</h1>
        </div>

        <div className="flex items-center gap-2 mt-4">
          <h1 className="text-gray-600">curated by</h1>

          <Image
            src={logo}
            alt="Curator"
            width={40}
            height={40}
            className="rounded-full"
          />
        </div>
      </div>
    </div>
  );
};

export default Gallery;
