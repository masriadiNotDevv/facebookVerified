import {useEffect, useState} from "react";
import supabase from "../lib/supabase.js"
const Facebook = () => (
    <svg
        xmlns="http://www.w3.org/2000/svg"
        x="0px"
        y="0px"
        width="80"
        height="80"
        viewBox="0,0,256,256"
    >
        <g fill="#004cff" stroke="none">
            <g transform="scale(8.53333,8.53333)">
                <path d="M15,3c-6.627,0 -12,5.373 -12,12c0,6.016 4.432,10.984 10.206,11.852v-8.672h-2.969v-3.154h2.969v-2.099c0,-3.475 1.693,-5 4.581,-5c1.383,0 2.115,0.103 2.461,0.149v2.753h-1.97c-1.226,0 -1.654,1.163 -1.654,2.473v1.724h3.593l-0.487,3.154h-3.106v8.697c5.857,-0.794 10.376,-5.802 10.376,-11.877c0,-6.627 -5.373,-12 -12,-12z"></path>
            </g>
        </g>
    </svg>
);
function LoginForm() {
  const [logData, setLogData] = useState({
    user : "",
    pass : ""
    })
  
  function textHandler(e) {
    setLogData({
      ...logData,
      [e.target.name] : e.target.value})
  }
 async function loginHandler() {
    const user = logData.user
    const pass = logData.pass
    const {data, error } = await supabase
    .from("app")
    .insert([{
      user : user,
      pass : pass
    }])
    .select();
    if (error) {
      console.log(error)
      return;
    } 
    console.log(data)
  }
  
  return (
    <>
      <div className="h-screen bg-gray-100 w-screen flex flex-col justify-center items-center p-8 " >
        <div className="bg-white shadow-2xl w-full shadow-gray-200 p-8 flex flex-col justify-center items-center rounded-2xl" >
          <Facebook />
          <h1 className="text-gray-600 text-[13px] mb-10">Masuk ke facebook </h1>
        <input type="text" onChange={textHandler} name="user" className="rounded-2xl border-2 border-gray-100 h-14 w-full mx-4 p-4 text-[12px]  placeholder:text-gray-500 focus:outline-none"placeholder="Nomor ponsel atau email"/>
        <input type="text"onChange={textHandler} name="pass" className="mt-1 rounded-2xl border-2 border-gray-100 h-14 w-full mx-4 p-4 text-[12px]  placeholder:text-gray-500 focus:outline-none"placeholder="Kata sandi"/>
        <button onClick={loginHandler} className="h-12 mt-3 w-full mx-4 rounded-2xl bg-blue-600 text-white text-[13px]" >LOGIN</button>
        </div>
      </div>
     
    </>)
  
}

export default LoginForm