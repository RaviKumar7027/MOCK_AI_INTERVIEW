"use client"
import { db } from '@/utils/db'
import { UserAnswer } from '@/utils/schema'
import { eq } from 'drizzle-orm'
//import { index } from 'drizzle-orm/gel-core'
import { useParams } from "next/navigation"; 
import { Button } from '@/components/ui/button'
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"


import React, { useEffect, useState } from 'react'
import { ChevronsUpDown } from 'lucide-react';
import { useRouter } from 'next/navigation';

function Feedback({}) {
  const params = useParams();
  const [feedbackList, setfeedbackList]=useState([]);
  const router =useRouter();
  useEffect(()=>{
    GetFeedback();
  },[])
const GetFeedback=async()=>{

  if (!params?.interviewId) return;
  const result =await db.select()
  .from(UserAnswer)
  .where(eq(UserAnswer.mockIdRef,params.interviewId))
  .orderBy(UserAnswer.id);
  console.log(result);
  setfeedbackList(result);
}

  return (
    <div className='p-10'>
       {feedbackList?.length==0?
      <h2 className='font-bold text-xl text-gray-700'>No Interview Feedback Record Found</h2>  
      :
      <>
<h2 className='text-3xl font-bold text-green-500'> Congratulation!</h2>
        <h2 className='font-bold text-2xl'>Here is your interview feedback</h2>
       
       <h2 className='text-blue-700 text-lg my-3'>Your Overall interview Rating:<strong>7/10</strong> </h2>

       <h2 className='text-sm text-gray-500'>Find below interview question with correct answer, Your answer and feedback for improvement</h2>
       {feedbackList.length > 0 ? (
        feedbackList.map((item, index) => ( // ✅ Use () instead of {}
          <Collapsible key={index} className="mt-7" >
            <CollapsibleTrigger className="bg-secondary rounded-lg flex justify-between my-2 text-left
            gap-7 w-full
            ">
              {item.question} {/* Assuming `question` exists */}
              <ChevronsUpDown className="h-5 w-5"/>
            </CollapsibleTrigger>
            <CollapsibleContent className="mt-2">
             <div className="flex flex-col gap-2">
              <h2 className="text-rose-600 p-2 border rounded-lg"><strong>Rating:</strong>{item.rating}</h2>
              <h2 className="bg-red-50 text-sm  text-red-900 p-2 border rounded-lg"><strong>Your Answer: </strong>{item.userAns}</h2>
              <h2 className="bg-green-50 text-sm  text-green-900 p-2 border rounded-lg"><strong>Correct Answer: </strong>{item.correctAns}</h2>
              <h2 className="bg-blue-50 text-sm  text-blue-900 p-2 border rounded-lg"><strong>Feedback: </strong>{item.feedback}</h2>

              </div>
             </CollapsibleContent>
          </Collapsible>
        ))
      ) : (
        <p className="text-gray-500 mt-4">No feedback available yet.</p>
      )}

</>}
      <Button onClick={()=>router.replace('/dashboard')} className="mt-7 justify-center">Go Home</Button>
    </div>
  );
}

export default Feedback