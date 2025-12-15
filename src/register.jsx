import { useState } from "react";
import Navigation from "./navigation";
import { Link, useNavigate } from "react-router-dom";
export default function Register(){
    const [username, setusername] = useState('');
    const [email, setemail] = useState('');
    const [password, setpassword] = useState('');
    const [error, setError] = useState(null);
    const navigate = useNavigate();
    function handleUsername(e){
        setusername(e.target.value);
    }
    function handleEmail(e){
        setemail(e.target.value);
    }
    function handlePassword(e){
        setpassword(e.target.value);
    }
const API = `${import.meta.env.VITE_API_URL}`;     
async function fetcher(){
        if(!username.trim() || !email.trim() || !password.trim()){
            return setError('enter full form')
        }
        try{
            const response = await fetch(`${API}/register`, {
                method: 'Post',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({username: username, password: password, email: email})
            });
            if(!response.ok){
                const responsed = await response.json()
                return setError(responsed.message)
            }
            const changed = await response.json()

            localStorage.setItem('token', changed.token);
            
            setemail('')
            setpassword('')
            setusername('')
            navigate('/Login')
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
        <div className="register">
            <div className="card-container"> 
            
                <h2 style={{textAlign: 'center', color: 'var(--text-light)', marginBottom: '10px'}}>Register</h2>
                <p><strong>remember your password and username </strong></p>
                <div>{error? <h4>{error}</h4>: ''}</div>
                <input type="text" placeholder="username..." value={username} onChange={handleUsername}/>
                <input type="email" placeholder="email..." value={email} onChange={handleEmail}/>
                <input type="password" placeholder="password..." value={password} onChange={handlePassword}/>
                <button onClick={fetcher}>Register</button>
                <p>have an account <Link to='/Login'>Login</Link></p>
            </div>
        </div>
        </>
    )
}