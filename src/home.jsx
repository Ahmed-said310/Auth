import { useNavigate } from "react-router-dom"
import Navigation from "./navigation";
export default function Home(){
    const navigate = useNavigate()
    function handleregister(){
        navigate('/register');
    }
    function handlelogin(){
        navigate('/Login');
    }
    return(
        <>
        <Navigation />
        <div className="home">
            
            <h1>Welcome</h1>
            <h3>This is simple <strong>AUTH</strong></h3>
            <button onClick={handleregister}>REGISTER</button>
            <button onClick={handlelogin}>Login</button>
        </div>
        </>
    )
}