import React from "react";
import { useState } from "react"
import nxt from "../assets/Logo 2.png"
import pc1 from "../assets/profile-circle.png"
import pc2 from "../assets/Group 14.png"
import './LoginForm.css'
import axios from "axios";
import Cookies from 'js-cookie';
function LoginForm() {
    const [username, setUserName] = useState("");
    const [password, setPassword] = useState("");
    const [showErr, setShowErr] = useState(false);
    const [err, setErr] = useState('')
    const [showPass,setShowPass]=useState(false)


    const onChangeUserName = (event) => {
        setUserName(event.target.value);
    }
    const onChangePassword = (event) => {
        setPassword(event.target.value);
    }

    return (
        <div className='bg-img'>
            <div className="login-bg">
                <div className="image">
                    <img src={nxt} />
                </div>
                <form className="form" onSubmit={async (e) => {
                    e.preventDefault()

                    const data = { username, password }
                    try{
                        const res = await axios.post('/api', data, {
                        headers: {
                            "Content-Type":'application/json'
                        },
                        withCredentials:true
                        })
                    if (res.data.jwt_token) {
                        document.cookie = `token=${res.data.jwt_token};path=/;max-age=604800`
                        window.location.href='/'
                        }
                    }
                    catch (error){
                        console.error("Login failed:", error);
                        setShowErr(true)
                        setErr(error.response.data.error_msg)
                    }
                }}>
                    <div className="input-box">
                        <label htmlFor="userName" className="label">
                            Username
                        </label>
                        <div className="input-cont">
                            <input type="text" id="userName" value={username} onChange={onChangeUserName} className="input" />
                            <img src={pc1} />
                        </div>
                    </div>
                    <div>
                        <label htmlFor="password" className="label">
                            Password
                        </label>
                        <div className="input-cont">
                            <input type={showPass?"text":"password"} id="password" value={password} onChange={onChangePassword} className="input" />
                            <img src={pc2} />
                        </div>
                    </div>
                    <div className="check-total">
                        <input type="checkbox" id="check-box" className="check" onClick={()=>{setShowPass(!showPass)}} />
                        <label htmlFor="check-box" className="label">
                            Show Password
                        </label>
                    </div>
                    <button className="button">Login</button>
                </form>
                {
                    showErr ?<p style={{color:'red'}}>{err}</p>: ''
                }
            </div>
        </div>
    )
}

export default LoginForm
