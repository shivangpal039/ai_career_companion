import React, { useState } from 'react'
import { Rl_nav } from './Rl_nav'
import { Link } from 'react-router-dom'
import toast, { Toaster } from "react-hot-toast";

export const Registerpage = () => {

    const [role,setRole] = useState("student")

    const [FormData,setFormData] = useState({
        fullname:"",
        email:"",
        password:""
    })

    const handleChange = (e)=>{
        const {name,value} = e.target;

        setFormData(
            {
                ...FormData,
                [name]:value
            }
        );

    };

    const handleSubmit = (e)=>{
        e.preventDefault();

        if(!FormData.fullname){
            toast.error("fullname is required");
            return;

        }

        if(!FormData.email){
            toast.error("email is required");
            return;
        }

        if(!FormData.password){
            toast.error("password is requires");
            return;
        }
            

        const data = {
            fullname:FormData.fullname,
            email:FormData.email,
            password:FormData.password,
            role : role,

        };

        console.log(data);
        toast.success("Account created successfully")
    };

  return (
    <div
    className='relative min-h-screen overflow-hidden bg-[#020308]'
    >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:50px_50px] pointer-events-none" />

        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] md:w-[700px] h-[500px] md:h-[700px] rounded-full bg-cyan-500/40 blur-[200px] md:blur-[400px] pointer-events-none" />

        <Rl_nav/>
        <Toaster
        position='top-right'
        ></Toaster>

        <div
        className='flex justify-center items-center'
        >
            <div
            className='bg-blue-900/10 w-[450px] h-[600px] rounded-2xl mt-8 border border-amber-50/10'
            >
                <form 
                
                onSubmit={handleSubmit}
                >

                    <div
                    className='mt-4'
                    >
                        <div
                        className='text-4xl text-white font-bold flex justify-center'
                        >
                            Create your account
                        </div>
                        <span
                        className='text-[18px] font-bold text-amber-50/50 flex justify-center mt-2'
                        >
                            Start your journey with CareerCompass
                        </span>
                    </div>

                    <div
                    className='text-[20px] font-bold flex  justify-center mt-4 mb-4 bg-blue-400/20 h-[58px] rounded-2xl w-[370px] ml-3 items-center ml-10 gap-2'
                    >
                       <div
                       className={`rounded-2xl w-[170px] flex justify-center h-[40px] cursor-pointer items-center
                        ${
                            role =="student"
                            ?"bg-green-900/50 text-white border-blue-400":"text-amber-50/50"
                        }
                        `}
                        onClick={()=>setRole("student")}
                       >
                        Student
                        </div> 
                       <div
                       className={`rounded-2xl w-[170px] flex justify-center h-[40px] cursor-pointer items-center
                        ${
                            role =="recruiter"
                            ?"bg-green-900/50 text-white border-blue-400":"text-amber-50/50"
                        }
                        `}
                        onClick={()=>{setRole("recruiter")}}
                       >
                        Recruiter
                        </div> 

                    </div>

                    <div
                    className='flex flex-col mb-4'
                    >
                        <label 
                        htmlFor="fullname"
                        className='text-[20px] font-serif text-amber-50/50 ml-10 '
                        >
                            fullname :
                        </label>

                        <input 
                        type="text"
                        name='fullname'
                        onChange={handleChange}
                        value={FormData.fullname}
                        
                        className='bg-amber-50/10 ml-10 w-[370px] h-[40px] rounded-[10px] text-gray-500 text-[18px]'
                        />
                        <label 
                        htmlFor="email"
                        className='text-[20px] font-serif text-amber-50/50 ml-10 '
                        >
                            email :
                        </label>

                        <input 
                        type="email"
                        name='email'
                        onChange={handleChange}
                        value={FormData.email}
                        className='bg-amber-50/10 ml-10 w-[370px] h-[40px] rounded-[10px] text-gray-500 text-[18px]'
                        />
                        <label 
                        htmlFor="password"
                        className='text-[20px] font-serif text-amber-50/50 ml-10 '
                        >
                            Password :
                        </label>

                        <input 
                        type="password"
                        name='password'
                        value={FormData.password}
                        onChange={handleChange}

                        className='bg-amber-50/10 ml-10 w-[370px] h-[40px] rounded-[10px] text-gray-500 text-[18px]'
                        />

                    </div>

                    <div
                    className='flex justify-center mt-10'
                    >
                        <button
                        className='text-white bg-blue-900/50 w-[370px] h-[40px] rounded-[10px] text-[20px] font-serif cursor-pointer hover:bg-green-900/50'
                        type='submit'
                        
                        >
                            Sing up {role} →
                        </button>

                    </div>

                </form>

                <div className="flex items-center gap-3 mt-10">
                    <hr className="flex-1 border-gray-300" />

                    <div className="text-gray-500">or</div>

                    <hr className="flex-1 border-gray-300" />
                </div>

                <div
                className='text-gray-400 flex justify-center mt-6'
                >
                    <div>
                        Already have account ?
                    </div>

                    <Link
                    to="/login"
                    >
                        <span
                        className='text-blue-400 cursor-pointer font-bold txt-[20px]'
                        >
                            Sing in
                        </span>
                    </Link>


                </div>

            </div>

        </div>

    </div>
  )
}
