import React, {useEffect} from 'react'
import {useNavigate} from "react-router";

export default function Home() {
    const navigate = useNavigate();
    useEffect(() => {
        const Verify = async () => {
            const token = localStorage.getItem('token');
            if (!token) {
                return navigate("/");
            }
            try {
                const res = await fetch("http://192.168.1.9:3001/profile", {
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`
                    },
                })
                if (!res.ok) {
                    console.log("Login failed!");
                    localStorage.removeItem("token");
                    navigate("/");
                }
            } catch (e) {
                console.log(e, "Your Token has expired or removed!");
                localStorage.removeItem("token");
                navigate("/");
            }
        }

        Verify();
    }, [navigate]);

    const handleLogout = async () => {
        localStorage.removeItem("token");
        navigate("/");
    }
    return (
        <>
            <div className="container flex flex-col w-full justify-center items-end">
                <button className="bg-primary my-3 p-3 px-8 mx-10 font-semibold rounded text-white cursor-pointer" onClick={handleLogout}> Log Out </button>
            </div>
            <div className="container-md flex mt-50 items-center justify-center">
                <img src="/success.gif" className="w-[50%]" alt=""/>
            </div>
        </>
    )
}
