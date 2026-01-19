import React from 'react'

const LoginPage = () => {
    
    const handlesubmit = async (e) => {
    e.preventDefault()
    alert("LOGIN");
  }

  return (
    <div className='flex justify-center items-center h-screen'>
      <div className='flex flex-col gap-6 justify-center items-center mt-8'>
        <h1 className='text-3xl font-bold'>Login Up Page</h1>
        <form
          className='flex flex-col gap-2 justify-center items-start w-full'
          onSubmit={handlesubmit}>
          <div>
            <label className='font-medium block' htmlFor="email">Email:</label>
            <input className='border border-gray-300 p-2 rounded-md w-full' type="email" placeholder='Email' />
          </div>
          <div>
            <label className='font-medium block' htmlFor="password">Password:</label>
            <input className='border border-gray-300 p-2 rounded-md w-full' type="password" placeholder='Password' />
          </div>
          <button className='bg-gray-400 p-2 rounded-md w-full' type='submit'>Login</button>
          <div>
            <p>Don't have an account ? <a href="/signup" className="text-blue-500">Sign Up</a></p>
          </div>
        </form>
      </div>
    </div>
  )
}

export default LoginPage
