"use client";

import React from "react";

const BookEvent = () => {
    const handleSubmit=(e:React.FormEvent)=>{
        e.preventDefault();
    }
  return (
    <div className=" w-100  p-6 flex flex-col gap-6">
      <h1 className="text-2xl py-3">Book Your Spot</h1>
        <form onSubmit={handleSubmit} className="flex flex-col">
            <label htmlFor="email">Email Address</label>
            <input className="backdrop-blur-3xl bg-dark-200 border rounded-md px-5 py-2.5" type="text" id="email" name="email" placeholder="Enter Your Email" />
            <button className=" bg-gray-800 mt-3 text-white w-full cursor-pointer items-center justify-center rounded-md px-4 py-2.5 text-lg font-semibold ">Submit</button>
        </form>
    </div>
  );
};

export default BookEvent;
