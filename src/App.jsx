import Login from "./login"
import Register from "./register"
import Home from "./home";
import Welcome from './welcome'
import Notfound from './Notfound';
import { Route, Routes } from "react-router-dom";
export default function App(){
  return(
    <>
    <Routes>
      <Route path="/" element = {<Home />}/>
      <Route path="/register" element = {<Register/>}/>
      <Route path="/Login" element = {<Login/>}/>
      <Route path="/welcome" element = {<Welcome />}/>

      <Route path="*" element = {<Notfound />}/>
    </Routes>
    </>
  )
}