import { useState,useEffect } from "react"
import MoodPicker from "./Components/MoodPicker";
import MoodLog from "./Components/MoodLog";

function App() {
  const [moods,setMoods]=useState(()=>{
    const saved=localStorage.getItem("moods");
    return saved? JSON.parse(saved) : []
  });

  useEffect(()=>{
   localStorage.setItem("moods",JSON.stringify(moods));
  },[moods]);
 
  const addMood=(emoji)=>{
    const today=new Date().toLocaleDateString();
    setMoods([...moods,{date:today,mood:emoji}]);

  };

  return (
    <div className="max-w-lg mx-auto mt-10 bg-gray-400 rounded-2xl shadow-lg p-4">
      <h1 className="text-3xl font-bold text-center text-gray-800 mb-6"> 🌈 Emoji Mood Journal</h1>
      <MoodPicker onPick={addMood} />
      <MoodLog moods={moods} />
    </div>
  )
}

export default App
