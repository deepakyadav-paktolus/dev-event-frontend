import React from "react";
import Navbar from "./components/Navbar";
import ExploreButton from "./components/ExploreButton";
import EventCard from "./components/EventCard";
import {events} from "../lib/constants";
const Home = () => {
  return (
    <>
      
      <div className="p-6 md:p-16">
        <section className="flex flex-col items-center w-100% gap-5 py-16">
          <h1 className="text-2xl flex items-center justify-center md:text-6xl">
            The Hub For Every Dev <br />
            Event You Cann't Miss
          </h1>
          <p className="text-[10px] md:text-xl">
            Hackathons, Meetups, and Conference, All at one place
          </p>
        </section>
        <ExploreButton />
        <section
          id="explore"
          className=" flex flex-row gap-5 py-16 flex-wrap  justify-center"
        >
          {events.map((event, index) => (
            <EventCard key={index} liked={false} title={event.title} image={event.image} location={event.location} date={event.date} time={event.time} slug={event.slug}  />
          ))}
        </section>
      </div>
    </>
  );
};

export default Home;
