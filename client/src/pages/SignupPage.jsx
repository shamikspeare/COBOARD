import React from 'react'
import { useState } from 'react'
import useSignup from '../hooks/useSignup'
import { useNavigate } from 'react-router-dom'

const SignupPage = () => {

  const [signupData, setSignupData] = useState({
    name: '',
    email: '',
    password: ''
  })

  const navigate = useNavigate();

  const { signup, isPending, error } = useSignup()

  const emailParam = encodeURIComponent(signupData.email);

  const handlesubmit = async (e) => {
    e.preventDefault();
    signup(signupData,{
      onSuccess:()=> navigate(`/verify-email?email=${emailParam}`)
    });
    alert("Form submitted");
  }

  return (
    <>
      <div className='flex justify-center items-center h-screen'>
        <div className='flex flex-col gap-6 justify-center items-center mt-8'>
          <h1 className='text-3xl font-bold'>Sign Up Page</h1>
          <form
            className='flex flex-col gap-2 justify-center items-start w-full'
            onSubmit={handlesubmit}>
            <div>
              <label className='font-medium block' htmlFor="username">Username:</label>
              <input className='border border-gray-300 p-2 rounded-md w-full' type="text" placeholder='name' value={signupData.name} onChange={(e) => setSignupData({ ...signupData, name: e.target.value })} />
            </div>
            <div>
              <label className='font-medium block' htmlFor="email">Email:</label>
              <input className='border border-gray-300 p-2 rounded-md w-full' type="email" placeholder='Email' value={signupData.email} onChange={(e) => setSignupData({ ...signupData, email: e.target.value })} />
            </div>
            <div>
              <label className='font-medium block' htmlFor="password">Password:</label>
              <input className='border border-gray-300 p-2 rounded-md w-full' type="password" placeholder='Password' value={signupData.password} onChange={(e) => setSignupData({ ...signupData, password: e.target.value })} />
            </div>
            <button className='bg-gray-400 p-2 rounded-md w-full' type='submit'>Sign Up</button>
            <div>
              <p>Already have an account ? <a href="/login" className="text-blue-500">Login</a></p>
            </div>
          </form>
        </div>
      </div>

    </>
  )
}

export default SignupPage
