import { useState } from "react";
import { useNavigate} from "react-router-dom";
import Navigation from "./navigation";
import { Link } from "react-router-dom";
export default function Login(){
    const [username, setusername] = useState('');
    const [password, setpassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    function handleUsername(e){
        setusername(e.target.value);
    }
    function handlePassword(e){
        setpassword(e.target.value);
    }
const API = `${import.meta.env.VITE_API_URL}`;
async function fetcher(){
        if(!username.trim() || !password.trim()){
            return setError('enter full form')
        }
        try{
            const response = await fetch(`${API}/login`, {
                method: 'Post',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({username: username, password: password})
            });
            if(!response.ok){
               const responsed = await response.json()
                return setError(responsed.message)
            }
            const changed = await response.json()
            if(!changed){
                return setError('try again');
            }
            localStorage.setItem('token', changed.token);

            navigate('/welcome');
        }
        catch (error){
            setError(error.message);
        }
            
    }

    if(error){
            setTimeout(() => {
                setError(null);
            }, 4000)}
    return(
        <>
        <Navigation />
        <div className="login">
            <div className="card-container">
                <h2 style={{textAlign: 'center', color: 'var(--text-light)', marginBottom: '10px'}}>Login</h2>
                <div>{error? <h4>{error}</h4>: ''}</div>
                <input type="text" placeholder="username..." value={username} onChange={handleUsername}/>
                <input type="password" placeholder="password..." value={password} onChange={handlePassword}/>
                <button onClick={fetcher}>Login</button>
                <p>don't have an account <Link to='/register'>Register</Link></p>
            </div>
        </div>
        </>
    )
}