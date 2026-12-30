import "../components/RegisterForm"
import RegisterForm from "../components/RegisterForm"

type RegisterPageProps = {
    onRegister: (user: {email: String}) => void
}

function RegisterPage({ onRegister }: RegisterPageProps){
    return(
        <main>
            <h1>Register</h1>
            <RegisterForm onRegister={onRegister}/>
        </main>
    )
}

export default RegisterPage