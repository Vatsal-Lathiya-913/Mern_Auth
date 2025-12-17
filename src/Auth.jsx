import React, {useState} from 'react'
import Signin from "./signin.jsx";
import Signup from "./signup.jsx";

export default function Auth() {
    const [active,setactive] = useState("signin");
    const handleSignIn = (e) => {
        setactive("signin");
    }
    const handleSignUp = (e) => {
       setactive("signup");
    }
    return (
        <div className='container-fluid bg-sky-500 h-dvh text-sky-900 flex flex-col justify-center items-center'>
            <div className="md:flex grid justify-center items-center space-x-2 my-2 font-semibold ">
                <button className={`sign-in-handler bg-gray-500 md:w-65 w-60 my-1 py-2 text-light rounded cursor-pointer transition ${active==="signin"?"focus:bg-gray-600":""}`} onClick={handleSignIn}> Sign in </button>
                <button className={`sign-up-handler bg-gray-500 md:w-65 w-60 py-2 text-light rounded cursor-pointer transition ${active==="signup"?"focus:bg-gray-600":""}`} onClick={handleSignUp}> Sign Up </button>
            </div>
            { active==="signin" && (
                    <div className="container sign-in-container">
                        <Signin/>
                    </div>
            )}

            {active==="signup" && (
                <div className={`container sign-up-container`}>
                    <Signup/>
                </div>
            )}
        </div>
    )
}
