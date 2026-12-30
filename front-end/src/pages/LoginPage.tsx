import { Link } from 'react-router'
import LoginForm from '../components/LoginForm'

type LoginPageProps = {
    onLogin: (user : {email: String}) => void
}

function LoginPage({ onLogin } : LoginPageProps){


    return(
        <main>  
            <h1> log in </h1>
            <LoginForm onLogin={onLogin} />
            <p>No account? <Link to="/register">Register</Link></p>
        </main>
    )
}

export default LoginPage