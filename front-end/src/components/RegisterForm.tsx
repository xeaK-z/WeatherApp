import { useState } from "react"
import { useNavigate } from "react-router"

type RegisterFormProps = {
    onRegister: (user: {email: String}) => void
}

function RegisterForm({ onRegister }: RegisterFormProps){
    const navigate = useNavigate();
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')

    async function handleSubmit(e: React.SubmitEvent){
        e.preventDefault()
        if (confirmPassword != password){
            return
        }
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: {'Content-Type': 'application/json'},
            body: JSON.stringify({email, password})
        })

        if (!response.ok){
            console.error(response.status)
            return
        }
        
        const data = await response.json()
        onRegister({email: data.email})
        navigate('/')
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
        <label htmlFor="confirmPassword">Confirm Password</label>
        <input
            id="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required  
        />



        <button type="submit">Register</button>
        

        </form>
    )
}

export default RegisterForm