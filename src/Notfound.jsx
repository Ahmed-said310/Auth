import { useNavigate } from "react-router-dom"
import Navigation from "./navigation";
export default function Notfound(){
    const navigate = useNavigate();
    function exit(){
        navigate('/')
    }
    return(
        <>
        <Navigation />
        <div className="notfound">
        
        <h1>404 Not found</h1>
        <h4>this page is'nt exist</h4>
        <button onClick={exit}>HOme</button>
        </div>
        </>
    )
}