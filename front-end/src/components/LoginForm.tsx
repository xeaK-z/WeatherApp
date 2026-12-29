import React, { useState } from "react"

type LoginFormProps = {
    onLogin: (user: { email : String}) => void 
}

function LoginForm({ onLogin }: LoginFormProps){
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    async function handleSubmit(e: React.SubmitEvent ){
        e.preventDefault()

        const response = await fetch('/api/auth/login',{
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({email, password})
        })

        if(!response.ok){
            console.error(response.status)
            return
        }
        const data = await response.json()
        onLogin({email: data.email})
    }

    return(
    <form onSubmit={handleSubmit}> 
        <label htmlFor="email"> Email </label>
        <input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
        />    
        <label htmlFor="password">Password</label>
        <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required  
        />

        <button type="submit">Log in</button>
        
    </form>
    )
}

export default LoginForm