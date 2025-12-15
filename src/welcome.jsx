import { useNavigate } from "react-router-dom"
import Navigation from "./navigation";
export default function Welcome(){
    const navigate = useNavigate();
    function logout(){
        localStorage.removeItem('token');

        navigate('/');
    }
    return(
        <>
        <Navigation />
        <div className="welcome">
            
            <h1>hello</h1>
            <p>you are Logged in</p>
            <h6>this is simple Auth using react , mongodb, node(express) and jwt authentication</h6>
            <button onClick={logout}>LOg OUT</button>
        </div>
        </>
    )
}