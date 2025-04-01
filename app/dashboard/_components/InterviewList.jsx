"use client";
import React, { useEffect, useState } from 'react'
import { useUser } from '@clerk/nextjs';
import { db } from '@/utils/db';
import { MockAiInterview } from '@/utils/schema';
import { desc, eq } from 'drizzle-orm';
import dynamic from 'next/dynamic';


function InterviewList() {
    const {user} =useUser();
    const [interviewList, setinterviewList]=useState([]);
    const InterviewItemCard = dynamic(() => import('./InterviewItemCard'), { ssr: false }); 
    useEffect(()=>{
        user&&GetInterviewList();
    },[user])
    const GetInterviewList =async()=>{
        const result =await db.select()
            .from(MockAiInterview)
            .where(eq(MockAiInterview.createdBy,user?.primaryEmailAddress?.emailAddress))
            .orderBy(desc(MockAiInterview.id));

        console.log(result);
        setinterviewList(result);
    }

  return (
    <div >
   <h2 className='font-medium text-xl'> Previous Mock Interview</h2>  
   <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 my-3'>
   {interviewList && interviewList.map((interview, index) => (
        <InterviewItemCard 
        interview={interview}
        key={index} />
    ))}
    </div> 
    </div>
  )
}

export default InterviewList
