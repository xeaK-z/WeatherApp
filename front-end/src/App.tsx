import { useState } from 'react'
import './App.css'


function App() {
  const [temp, setTemp] = useState(0)
  async function handleClick(){
    const response = await fetch('/api/weather?lat=2&lon=2')

    if (!response.ok) {
      console.error('Request failed', response.status)
      return
    }

    const data = await response.json()
    setTemp(data.current.temperature_2m)
  }


  return (
    <>
      <button onClick={handleClick}>
          getWeather
      </button>
      {temp !== null && <p>Temperature: {temp} degrees </p>}
    </>
  )
}

export default App
