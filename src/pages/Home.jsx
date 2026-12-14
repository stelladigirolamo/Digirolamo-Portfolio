import { useState } from "react"

function Home() {
  const [clicks, setClicks] = useState(0)

  return (
    <div className="p-8">
        <img src="images/flower.jpg" className="w-40 rounded-full" />
      <h1 className="text-5xl font-bold">Stella</h1>
      <p className="text-xl">One sentence about you.</p>
      <button onClick={() => setClicks(clicks + 1)} >
        Clicks: {clicks} times
      </button>
    </div>
  )
}

export default Home
