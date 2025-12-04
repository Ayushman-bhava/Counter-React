import { useState } from "react"

function App() {
  const [count, setCount] = useState(0)

  const textColor = count>0 ?"text-green-300": count<0? "text-red-300": "text-gray-300"

  return (
    <>
      <div className="mt-32 text-[50px] font-bold text-blue-500 text-center">Counter App</div>
      <div className={`text-center text-[100px] mb-10 font-bold ${textColor}`}>{count}</div>
      <div className="flex gap-3 text-3xl justify-center">
        <button className="bg-red-300 p-2 rounded-xl font-bold text-gray-500" onClick={()=>setCount(count-1)}>Decrement</button>
        <button className="bg-gray-300 p-2 rounded-xl font-bold text-gray-500" onClick={()=>setCount(0)}>Reset</button>
        <button className="bg-green-300 p-2 rounded-xl font-bold text-gray-500" onClick={()=>setCount(count+1)}>Increment</button>
      </div>
    </>
  )
}

export default App
