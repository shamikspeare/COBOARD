import { useEffect, useState, useRef } from 'react';
import { useSearchParams, useNavigate } from "react-router-dom";
import useVerifyEmail from '../hooks/auth/useVerifyEmail';
import Counter from '../components/auth/Counter';
import { Mail } from 'lucide-react';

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
  useEffect(() => {
    if (!email) navigate('/signup');
  }, [navigate, email]);

  if (!email) return null;

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-200 p-4 font-sans">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 border border-gray-100">

        <div className="text-center mb-8">
          <div className="mx-auto bg-yellow-50 w-16 h-16 rounded-full flex items-center justify-center mb-4">
            <Mail className="w-8 h-8 text-yellow-600" />
          </div>
          <h1 className="text-3xl font-extrabold text-gray-900 tracking-tight mb-2">Verify Your Email</h1>
          <p className="text-gray-500 text-sm">
            We've sent a code to <span className="font-medium text-gray-700">{email}</span>
          </p>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="flex justify-center gap-2 sm:gap-3 mb-8">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl sm:text-2xl font-bold border border-gray-300 rounded-lg focus:border-yellow-500 focus:ring-4 focus:ring-yellow-100 outline-none transition-all bg-gray-50 hover:bg-white"
              />
            ))}
          </div>

          {error && (
            <div className="mb-4 text-center text-red-500 text-sm bg-red-50 p-2 rounded-lg border border-red-100">
              {error.message || "Verification failed. Please try again."}
            </div>
          )}

          <div className="flex flex-col gap-4">
            <button
              type="submit"
              disabled={isPending}
              className="w-full bg-yellow-400 hover:bg-yellow-500 font-bold py-3.5 px-4 rounded-xl shadow-lg hover:shadow-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95 duration-200"
            >
              {isPending ? 'Verifying...' : 'Verify Email'}
            </button>

            <div className="text-center text-sm text-gray-500">
              <Counter />
            </div>

            <p className="text-center text-xs text-gray-400 mt-2">
              Check spam folder if you don't see the email.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}

export default VerifyEmailPage;
