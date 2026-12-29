import { useEffect, useState } from 'react'
import LoginForm from './components/LoginForm'
import './App.css'

type User = { email : String}

function App() {

  const [user, setUser] = useState<User | null>(null)
  const [temp, setTemp] = useState(0)

  useEffect(() => {
    async function loadUser(){
      try{
        const response = await fetch('/api/auth/me')
        if (response.ok){
          const data = await response.json()
          setUser({email: data.email})
         }
        } catch (error){
          console.log("Could not load user", error)
        } finally {

        }
       }
    loadUser();
  }, [])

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
      {user ? ( <>
        <p>Welcome {user.email}</p>
        <button onClick={handleClick}>
          getWeather
        </button>
        {temp !== null && <p>Temperature: {temp} degrees </p>}
        
        </>) : (
            <LoginForm onLogin={setUser}></LoginForm>
        )}
    </>
  )
}

export default App
