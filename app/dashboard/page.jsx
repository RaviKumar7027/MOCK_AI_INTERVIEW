//import { UserButton } from "@clerk/nextjs";
import React from "react";
import AddnewInterview from "./_components/AddnewInterview";
import InterviewList from "./_components/InterviewList";

function page() {
  return (
    <div className="p-10 ">
      {/* Heading Section */}

      <h2 className="font-extrabold text-3xl text-gray-900 tracking-wide">
        Dashboard
      </h2>
      <h2 className="text-gray-700 text-lg mt-1">
        Create and Start your AI Mockup Interview
      </h2>

      {/* Grid Container */}
      <div className="grid grid-cols-1 md:grid-cols-3 my-5">
        <AddnewInterview />
      </div>
      {/* Previous Interview List */}
      <InterviewList/>
    </div>
  );
}

export default page;
