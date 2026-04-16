"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { CiHeart } from "react-icons/ci";
import { FaHeart } from "react-icons/fa6";
import { IoMdHeart } from "react-icons/io";

interface EventCardProps {
  image: string;
  title: string;
  location: string;
  date: string;
  time: string;
  slug: string;
  liked: boolean
}
const EventCard = ({ image, title, location, date, time, slug, liked }: EventCardProps) => {
  // const [liked, setLiked] = useState(false)
  return (
    <Link href={`/events/${slug}`}><div className="h-100 min-w-fit md:h-101.5 md:w-101.5  rounded-2xl relative">
      <Image
        className="rounded-2xl pb-2.5 h-70 w-96 md:h-75 md:w-101.5"
        src={image}
        alt="logo"
        width={410}
        height={300}
      />
      <span className="absolute top-3 right-3 bg-black/30 border rounded-lg p-1">
       { liked ? <IoMdHeart   
 size={22} color="red" /> : <CiHeart size={22} />}
      </span>
      <section className="">
        <span className="flex gap-3 text-white/75  sm:text-sm text-[14px] font-light">
          {" "}
          <Image
            src="/icons/pin.svg"
            alt="loaction"
            width={18}
            height={18}
          />{" "}
          {location}
        </span>
        <p className="sm:text-2xl text-xl py-2 md:p-1 font-semibold">
          {title}
        </p>
        <div className="flex items-center flex-row gap-9">
          {" "}
          <span className="flex gap-3 text-white/75  sm:text-sm text-[14px] font-light">
            {" "}
            <Image
              src="/icons/calendar.svg"
              alt="calendar"
              width={18}
              height={18}
            />
            {date}
          </span>{" "}
          |
          <span className="flex gap-3 text-white/75 sm:text-sm text-[14px] font-light">
            {" "}
            <Image
              className="w-4 h-4 sm:w-5 sm:h-5 md:w-5 md:h-5"
              src="/icons/clock.svg"
              alt="clock"
              width={18}
              height={18}
            />{" "}
            {time}
          </span>
        </div>
      </section>
    </div></Link>
  );
};

export default EventCard;
