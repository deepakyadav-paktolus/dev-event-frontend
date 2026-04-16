"use client";

import Image from "next/image";
import Link from "next/link";

const ExploreButton = () => {
  return (
    <div className=" flex items-center justify-center">
      <button
        className=" flex border backdrop-blur-md text-md md:text-xl rounded-2xl items-center gap-2 px-4 py-2 bg-black/20 border-black/10"
        onClick={() => console.log("clicked")}
      >
        <a className="flex flex-row" href="#explore">
          Explore Events{" "}
          <Image
            src="/icons/arrow-down.svg"
            alt="arrow"
            width={24}
            height={24}
          ></Image>
        </a>
      </button>
    </div>
  );
};

export default ExploreButton;
