"use client";
import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { createChatSession } from "@/utils/GeminiAIModal.js";
import { LoaderCircle } from "lucide-react";
import { MockAiInterview } from "@/utils/schema";
import { v4 as uuidv4 } from "uuid";
import { useUser } from "@clerk/nextjs";
import moment from "moment/moment";
import {db}  from "@/utils/db";
import { useRouter } from "next/navigation";
function AddnewInterview() {
  const [openDailog, setOpenDailog] = useState(false);
  const [jobPosition, setJobPosition] = useState();
  const [jobDesc, setJobDesc] = useState();
  const [jobExperience,setJobExperience] = useState();
  const [loading,setLoading] =useState(false);
  const [jsonResponse,setJsonResponse] = useState([]);
  const {user} = useUser();
  const router =useRouter();

  const onSubmit = async (e) => {
    setLoading(true);
    e.preventDefault();
    console.log(jobPosition, jobDesc, jobExperience);
  console.log(db);
    const InputPrompt = `
    You are an AI interviewer conducting an interview for the given job position. 
    Generate **5 highly relevant interview questions and answers** based on the **job position, required experience, and job description**.
    
    **Job Details:**
    - Job Position: ${jobPosition}
    - Job Description: ${jobDesc}
    - Years of Experience: ${jobExperience}
    
    **Requirements for Questions:**
    - The questions should be **deeply related to the job** (e.g., for a Full Stack Developer, ask about frontend, backend, databases, APIs, deployment, etc.).
    - Focus on **real-world experience**, not just theory.
    - If the job mentions a **specific tech stack**, include **questions on those technologies**.
    - Return a **valid JSON array** with "question" and "answer" fields.
    
    **Example Output Format:**
    [
      {
        "question": "What frontend technologies have you worked with, and how did you handle state management?",
        "answer": "I have used React.js with Redux and Context API for state management. In my previous project, I optimized state handling to improve performance by 30%."
      },
      {
        "question": "How do you structure your backend APIs for scalability?",
        "answer": "I design RESTful APIs using Express.js with proper route modularization and database indexing to handle high traffic efficiently."
      },
      {
        "question": "Can you explain a challenging bug you faced while working on authentication?",
        "answer": "Yes, I once had an issue with JWT expiration timing, which caused token invalidation inconsistencies. I resolved it by implementing a refresh token mechanism."
      }
    ] 
    
    **Strictly return only JSON without any extra text.**
    `;
    
  
    try {
      const chatSession = createChatSession();
      console.log("Chat Session:", chatSession);
      // ✅ Create a new session before sending a message
      const result = await chatSession.sendMessage(InputPrompt);
      const MockJsonResp =(result.response.text()).replace('```json','').replace('```','');
      console.log(JSON.parse(MockJsonResp));
      setJsonResponse(MockJsonResp);

      if(MockJsonResp){
      const resp = await db.insert(MockAiInterview)
      .values({
        mockId:uuidv4(),
        jsonMockResp:MockJsonResp,
        jobPosition:jobPosition,
        jobDesc:jobDesc,
        jobExperience:jobExperience,
        createdBy:user?.primaryEmailAddress?.emailAddress,
        createdAt:moment().format('DD-MM-yyyy')
      }).returning({mockId:MockAiInterview.mockId})
        console.log("Inserted Id:",resp);

        if(resp){
          setOpenDailog(false);
          router.push('/dashboard/interview/'+resp[0]?.mockId);
        }
    }
    else{
      console.log("Error in response");
    }  
      
    } catch (error) {
      console.error("Error sending message:", error);
    }
    finally {
      setLoading(false);  // ✅ Stop loading after request completes
    }
  };
  
  return (
    <div className="flex justify-center items-center">
      <div
        className="p-12 border border-gray-400 rounded-xl bg-gradient-to-r from-purple-500 to-indigo-600 
        text-white shadow-lg transition-all duration-300 ease-in-out
        hover:scale-110 cursor-pointer hover:shadow-2xl hover:from-indigo-600 hover:to-purple-500"
        onClick={() => setOpenDailog(true)}
      >
        <h2 className="font-extrabold text-xl text-center tracking-wide drop-shadow-md">
          + Add New
        </h2>
      </div>
  
      {/* Dialog box */}
      <Dialog open={openDailog} onOpenChange={setOpenDailog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="font-bold">Tell us more about your job interviewing</DialogTitle>
            <DialogDescription>
              Add details about your job position/role.
            </DialogDescription>
          </DialogHeader>
  
          {/* ✅ Form ko properly handle karna */}
          <form
            onSubmit={onSubmit}
          >
            <div className="mt-7 my-2">
              <label>Job Role/Job Position</label>
              <Input
                placeholder="Ex. Full Stack Developer"
                required
                onChange={(event) => setJobPosition(event.target.value)}
              />
            </div>
            <div className="my-3">
              <label>Job Description/Tech Stack (In Short)</label>
              <Textarea
                placeholder="Ex. React, Angular, Node.js, MySQL etc."
                required
                onChange={(event) => setJobDesc(event.target.value)}
              />
            </div>
            <div className="my-3">
              <label>Years Of Experience</label>
              <Input
                placeholder="Ex. 5"
                type="number"
                max="50"
                min="0"
                required
                onChange={(event) => setJobExperience(event.target.value)}
              />
            </div>
  
            {/* ✅ Buttons form ke andar rakho taki submit properly ho */}
            <div className="flex gap-5 justify-end mt-5">
              <Button type="button" variant="ghost" onClick={() => setOpenDailog(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ?(
                <>
                <LoaderCircle className="animate-spin inline-block mr-2"/>Generating from AI...
                </>
                ):('Start Interview')
              }
                </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
  
}

export default AddnewInterview;
