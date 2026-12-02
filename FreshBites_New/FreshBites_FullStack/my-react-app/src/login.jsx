import { useNavigate } from "react-router-dom";
import Image from "./image";
import Footer from "./footer";
import { useDispatch, useSelector } from "react-redux";
import { loginUser } from "./authSlice";
import { useState, useEffect } from "react";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { error, loading, isAuthenticated } = useSelector((state) => state.auth);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  useEffect(() => {
    if (isAuthenticated) navigate("/");
  }, [isAuthenticated, navigate]);

  const handleLogin = () => {
    if (!email || !password) { alert("Please enter email and password"); return; }
    dispatch(loginUser({ email, password }));
  };

  return (
    <div>
      <Image title="Login" />
      <div className="min-h-screen flex flex-col items-center justify-center bg-white">
        <div className="bg-red-100 rounded-lg px-12 py-10 w-full max-w-md text-center">
          <div className="mb-8 text-left">
            <label className="block text-gray-600 mb-2">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-gray-400 focus:outline-none focus:border-red-500 py-1" />
          </div>
          <div className="mb-10 text-left">
            <label className="block text-gray-600 mb-2">Password</label>
            <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-gray-400 focus:outline-none focus:border-red-500 py-1" />
          </div>
          {error && <p className="text-red-600 mb-4">{error}</p>}
          <button onClick={handleLogin} disabled={loading}
            className="bg-red-500 text-white px-6 py-2 rounded-md hover:bg-red-600 transition disabled:opacity-60">
            {loading ? "Logging in..." : "Login"}
          </button>
        </div>
        <p className="mt-6 text-gray-800">
          Don't have an account?{" "}
          <span onClick={() => navigate("/signup")} className="text-red-500 cursor-pointer font-medium">
            Create an account
          </span>
        </p>
      </div>
      <Footer />
    </div>
  );
}

export default Login;
