import React, {useState} from 'react';
import {useNavigate} from "react-router";

export default function Signin() {
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    })
    const [raiseError, setRaiseError] = useState({
        email: "",
        password: "",
    })
    const [showPsw, setShowPsw] = React.useState("show");
    const navigate = useNavigate();

    const onChange = (e) => {
        setFormData({...formData, [e.target.name]: e.target.value});
        setRaiseError({...raiseError, [e.target.name]: ""});
    }

    const handlePassword = (event) => {
        event.preventDefault();
        if(showPsw === "hide") {
            setShowPsw("show");
        }else{
            setShowPsw("hide");
        }
    }

    const handleLogin  = async (event) => {
        event.preventDefault();

        //Frontend Validation
        // let valid = true;
        // const newErrors = {
        //     email:"",
        //     password: "",
        // }
        if(formData.email==="" || !formData.email.includes("@")) {
            return alert("Please enter valid email address");
        }
        if(formData.password==="" || formData.password.length<6) {
            return alert("Password must be at least 6 characters");
        }

        try{
            //fetch Login
            const res = await fetch("http://192.168.1.9:3001/api/auth/login", {
                method: "POST",
                body: JSON.stringify(formData),
                headers: {
                    "Content-Type": "application/json",
                }
            })
            if(!res.ok){
                return alert("Invalid Credentials!");
            }
            const user = await res.json();
            localStorage.setItem("token", user.token);
            alert("Login Successful!");
            navigate("/auth/true");
        }catch(e){
            alert("Login failed!");
        }
    }
    return (
        <>
            <div className="container-sm rounded-md bg-sky-100 h-auto p-5 flex flex-col justify-center">
                <form method="POST" onSubmit={handleLogin}>
                    <p className="text-center text-2xl font-semibold py-5"> User Authentication </p>
                    <div className="form-group">
                        <label htmlFor="email" className="font-bold"> Email : </label>
                        <input type="email" name="email" id="email" placeholder="Enter Email" className="border-1 rounded p-2 rounded w-full" onChange={onChange} />
                        { raiseError.email && (
                            <div className="text-sm flex mt-1 px-1 text-danger hidden">
                                <img src="/warning-icon.svg" alt=""/>
                                <span className="px-1"> {raiseError.email} </span>
                            </div>
                        )}
                    </div>
                    <div className="form-group py-5">
                        <label htmlFor="psw" className="font-bold"> Password : </label>
                        <div className="flex border-1 rounded">
                            <input type={`${showPsw==="show"?"password":"text"}`} name="password" id="psw" placeholder="Enter Password" className="p-2 rounded w-full" onChange={onChange}/>
                            <button className="bg-gray-500 text-white border-0 text-center font-semibold cursor-pointer px-4" onClick={handlePassword}> {showPsw} </button>
                        </div>
                        {
                            raiseError.password && (
                                <div className="text-sm flex text-danger items-center mt-1 px-1 hidden">
                                    <img src="/warning-icon.svg" alt=""/>
                                    <span className="px-1"> {raiseError.password} </span>
                                </div>
                            )
                        }
                    </div>
                    <div className="log-in-btns flex -mx-3 mt-2 justify-end">
                        <button type="reset" className="reset-form bg-gray-600 py-2 px-5 text-gray-200 rounded cursor-pointer"> Reset </button>
                        <button type="submit" className="login mx-3 bg-sky-600 py-2 px-5 rounded text-white cursor-pointer"> Log In </button>
                    </div>
                </form>
            </div>
        </>
    )
}
