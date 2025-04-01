"use client";
import { db } from '@/utils/db';
import { MockAiInterview } from '@/utils/schema';
import React, { useEffect, useState } from 'react'
import { eq } from 'drizzle-orm';
import Webcam from 'react-webcam';
import { Lightbulb, WebcamIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
function Interview({params}) {

  const [interviewData, setInterviewData] = useState();
  const [webCamEnabled, setWebCamEnabled] = useState(false);
    useEffect(()=>{
       console.log(params.interviewId) 
       GetInterviewDetails();
    },[])
    const GetInterviewDetails=async()=>{
      const result = await db.select().from (MockAiInterview)
      .where(eq(MockAiInterview.mockId,params.interviewId))

     // console.log(result);
      setInterviewData(result[0]);
    }
  return (
    <div className="my-16 flex flex-col items-center justify-center text-center">
    <h2 className="font-extrabold text-3xl text-primary mb-8">
      Let's Get Started 🚀
    </h2>
  
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-5xl">
      {/* Webcam Section */}
      <div className="flex flex-col items-center justify-center bg-gray-100 p-6 rounded-xl shadow-lg">
        {webCamEnabled ? (
          <Webcam
            onUserMedia={() => setWebCamEnabled(true)}
            onUserMediaError={() => setWebCamEnabled(false)}
            className="rounded-lg shadow-md"
            style={{ height: 300, width: 300 }}
          />
        ) : (
          <>
            <WebcamIcon className="h-72 w-full my-5 p-20 bg-secondary rounded-lg border border-gray-300 shadow-md" />
            <Button variant="ghost"
              className="w-full text-red-500 px-6 py-3 bg-amber-500 rounded-lg text-lg font-semibold shadow-md transition-all duration-300"
              onClick={() => setWebCamEnabled(true)}
            >
              🎥 Enable Webcam & Microphone
            </Button>
          </>
        )}
        {/* Start Interview Button */}
        <Link href={'/dashboard/interview/'+params.interviewId+'/start'}>
      <Button
        className="mt-6 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg text-lg font-semibold shadow-md transition-all duration-300"

      >
        🚀 Start Interview
      </Button>
      </Link>
      </div>
 
      {/* Job Details Section */}
      <div className="flex flex-col gap-6 bg-gray-50 p-6 rounded-xl shadow-lg">
        <h2 className="text-lg font-semibold">
          <strong className="text-primary">Job Role / Job Position:</strong>{" "}
          {interviewData?.jobPosition || (
            <span className="text-gray-400">Loading...</span>
          )}
        </h2>
  
        <h2 className="text-lg font-semibold">
          <strong className="text-primary">Job Description / Tech Stack:</strong>{" "}
          {interviewData?.jobDesc || (
            <span className="text-gray-400">Loading...</span>
          )}
        </h2>
  
        <h2 className="text-lg font-semibold">
          <strong className="text-primary">Years of Experience:</strong>{" "}
          {interviewData?.jobExperience || (
            <span className="text-gray-400">Loading...</span>
          )}
        </h2>
      </div>
      <div className="p-6 border border-yellow-300 rounded-lg shadow-md bg-yellow-100">
  <h2 className="text-lg font-semibold flex items-center gap-2 text-yellow-500">
    <Lightbulb className="text-yellow-500" />
    Information
  </h2>
  <h2 className="mt-2 text-yellow-500 text-sm text-center">
    {process.env.NEXT_PUBLIC_INFORMATION}
  </h2>
</div>

    </div>
  </div>
  
  )
}

export default Interview
