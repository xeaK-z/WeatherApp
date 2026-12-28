import React, { useState } from "react"

type LoginFormProps = {
    onLogin: (user: { email : String}) => void 
}

function LoginForm({ onLogin }: LoginFormProps){
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    function handleSubmit(e: React.SubmitEvent ){
        e.preventDefault()
        onLogin({email})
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