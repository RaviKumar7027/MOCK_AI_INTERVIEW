import { Lightbulb, Volume2 } from 'lucide-react';
import React, { useState } from 'react';

function QuestionsSection({ mockInterviewQuestion,activeQuestionIndex }) {
  // const [activeQuestionIndex, setActiveQuestionIndex] = useState(0);
 const texToSpeach = (text) => {
if('speechSynthesis' in window){
const speech = new SpeechSynthesisUtterance(text);
window.speechSynthesis.speak(speech);
}
else{
  alert('Your browser does not support text to speech')
}
 
}
  return (
    <div className="p-5 border rounded-lg my-10">
      {/* Questions Container - 50% Width & Centered */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
        {mockInterviewQuestion.map((question, index) => (
          <button
            key={index}
            className={`p-2 border rounded-full text-xs md:text-sm text-center cursor-pointer
              ${activeQuestionIndex === index ? 'bg-blue-600 text-white font-bold shadow-lg' : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}
            `}
            onClick={() => setActiveQuestionIndex(index)}
          >
            Question #{index + 1}
          </button>
        ))}
      </div>

      {/* Active Question Display */}
      
        <h2 className="my-5 text-md md:text-lg">
          {mockInterviewQuestion[activeQuestionIndex]?.question}
        </h2>
        <Volume2 className='cursor-pointer' onClick={()=>texToSpeach(mockInterviewQuestion[activeQuestionIndex]?.question)}/>

        {/* Note Section */}
        <div className="border rounded-lg p-5 bg-blue-100 mt-20">
          <h2 className='flex gap-2 items-center text-primary'>
          <Lightbulb className="text-yellow-600" />
          <strong>Note:</strong>
       </h2> 
       <h2 className='text-sm text-primary my-2'>
        {process.env.NEXT_PUBLIC_QUESTION_NOTE}
       </h2>
       </div>
     
    </div>
  );
}

export default QuestionsSection;
