import { useEffect,useState, useRef } from 'react';
import { useSearchParams, useNavigate } from "react-router-dom";
import useVerifyEmail from '../hooks/useVerifyEmail';
import useAuth from '../hooks/useAuth';
import Counter from '../components/Counter';

const VerifyEmailPage = () => {

  const [searchParams] = useSearchParams();
  const email = searchParams.get("email");
  const navigate = useNavigate();

  // OTP Logic
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const inputRefs = useRef([]);

  const handleChange = (index, value) => {
    if (isNaN(value)) return;
    const newOtp = [...otp];
    // Allow only one digit
    newOtp[index] = value.substring(value.length - 1);
    setOtp(newOtp);

    // Move to next input if value is entered
    if (value && index < 5) {
      inputRefs.current[index + 1].focus();
    }
  };

  const handleKeyDown = (index, e) => {
    // Move to previous input on backspace if current is empty
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1].focus();
    }
  };

  // button logic
  const { verifyEmail, isPending, error } = useVerifyEmail()

  const handleSubmit = async (e) => {
    e.preventDefault();
    const verificationCode = otp.join("");
    verifyEmail({ email, verificationCode }, {
      onSuccess: () => {
        navigate('/dashboard');
      }
    });
  }

// REDIRECT LOGIC 
  const { data:authUser, isLoading } = useAuth();
    useEffect(() => {
      if(isLoading) return; // wait until loading is done
      if (authUser) navigate('/dashboard');
      if(!email) navigate('/signup');
  }, [authUser, isLoading, navigate, email]);
  if (isLoading) return <div className="text-center mt-10">Checking status...</div>;
  if (!email) return null;

  return (
    <div>
      <h1>Verify Your Email</h1>
      <p>Email: {email}</p>
      <p>Please check your inbox and click on the verification link to verify your email address.</p>
      <p>Check spam folder if you don't see the email.</p>
      <Counter />

      <div className="flex gap-4 my-6 justify-center">
        {otp.map((digit, index) => (
          <input
            key={index}
            ref={(el) => (inputRefs.current[index] = el)}
            type="text"
            maxLength="1"
            value={digit}
            onChange={(e) => handleChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className="w-10 h-12 text-center text-2xl border-b-2 border-gray-400 focus:border-black outline-none bg-transparent font-bold transition-colors"
          />
        ))}
      </div>
      <div>
        <button
          className='bg-gray-400 p-2 rounded-md'
          onClick={handleSubmit}
          disabled={isPending}
        >
          Submit OTP</button>
      </div>
    </div>
  )
}

export default VerifyEmailPage
