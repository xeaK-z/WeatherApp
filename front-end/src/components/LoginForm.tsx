import React, { useState } from "react"

function LoginForm(){
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')

    function handleSubmit(e: React.SubmitEvent ){
        e.preventDefault()
        console.log("test")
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