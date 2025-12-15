import { useNavigate } from "react-router-dom";
export default function Navigation(){
    const navigate = useNavigate()
    function home(){
        navigate('/')
    }
    return(
    <div className="navigation">
        <h1 onClick={home}>Auth</h1>
        <p>simple auth</p>
    </div>
    )
}