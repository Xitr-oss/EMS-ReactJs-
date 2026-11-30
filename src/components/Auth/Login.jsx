

const Login = () => {
  return (
    <div className='flex justify-center items-center w-screen h-screen'>
      <div className='border-2 border-red-600'>
        <form className='flex flex-col items-center gap-4 p-4'>
          
          <input className='border-2 p-3 text-xl text-black outline-none bg-transparent border-emerald-600 rounded-full placeholder:text-black' type="email" placeholder="Enter your email"/>
          <input className='border-2 p-3 text-xl text-black outline-none bg-transparent border-emerald-600 rounded-full placeholder:text-black' type="password" placeholder="Enter your password"/>
          <button className='border-none p-3 text-xl text-black outline-none bg-emerald-600 rounded-full placeholder:text-black'type="submit">Login</button>
        </form>

      </div>
      
    </div>
  )
}

export default Login
