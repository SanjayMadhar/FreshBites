import { useNavigate } from "react-router-dom";
import Footer from "./footer";
import Image from "./image";
import { useDispatch, useSelector } from "react-redux";
import { signupUser } from "./authSlice";
import { useState, useEffect } from "react";

function Signup() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { error, loading, isAuthenticated } = useSelector((state) => state.auth);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (isAuthenticated) { alert("Signup successful! Welcome!"); navigate("/"); }
  }, [isAuthenticated, navigate]);

  const handleSignup = () => {
    if (!fullName || !email || !password) { alert("Please fill all fields"); return; }
    dispatch(signupUser({ fullName, email, password }));
  };

  return (
    <div>
      <Image title="Signup" />
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <div className="bg-red-100 rounded-lg px-14 py-12 w-full max-w-md">
          <div className="mb-8">
            <label className="block text-gray-600 mb-2">Full name</label>
            <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)}
              className="w-full bg-transparent border-b border-gray-400 focus:outline-none focus:border-red-500 py-1" />
          </div>
          <div className="mb-8">
            <label className="block text-gray-600 mb-2">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-gray-400 focus:outline-none focus:border-red-500 py-1" />
          </div>
          <div className="mb-10">
            <label className="block text-gray-600 mb-2">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-gray-400 focus:outline-none focus:border-red-500 py-1" />
          </div>
          <div className="text-center">
            <button onClick={handleSignup} disabled={loading}
              className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition disabled:opacity-60">
              {loading ? "Signing up..." : "Sign Up"}
            </button>
          </div>
          {error && <p className="text-red-600 mt-4 text-center">{error}</p>}
        </div>
        <p className="mt-10 text-gray-800">
          Already have an account?{" "}
          <span onClick={() => navigate("/login")} className="text-red-500 cursor-pointer font-medium">Login</span>
        </p>
      </div>
      <Footer />
    </div>
  );
}

export default Signup;
