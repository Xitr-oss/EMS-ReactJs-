import { useState } from "react"

const Login = () => {
  const[email, setEmail] = useState('')
  const[password, setPassword] = useState('')
  const submitHandler=(e)=>{
    
    e.preventDefault()
    console.log("email is",email)
    console.log("password is",password)
    setEmail('')
    setPassword('')
  }

  return (
    <div className='flex justify-center items-center w-screen h-screen'>
      <div className='border-2 rounded-xl border-emerald-600 p-20'>

        <form 
        onSubmit={(e)=>{
          submitHandler(e)
        }}
        className='flex flex-col items-center  gap-4'>
          <input
          value={email}
          onChange={(e)=>{
            setEmail(e.target.value)
          }} 
          required className='border-2 p-3 text-xl text-black outline-none bg-transparent border-emerald-600 rounded-full placeholder:text-gray-400' type="email" placeholder="Enter your email"/>
          <input
          value={password}
          onChange={(e)=>{
            setPassword(e.target.value)
          }} 
          required className='border-2 p-3 text-xl text-black outline-none bg-transparent border-emerald-600 rounded-full placeholder:text-gray-400' type="password" placeholder="Enter your password"/>
          <button className='border-none p-3 text-xl text-black outline-none bg-emerald-600 mt-5 rounded-full placeholder:text-black'type="submit">Login</button>
        </form>

      </div>
      
    </div>
  )
}

export default Login
