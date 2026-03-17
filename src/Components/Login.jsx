import { useState } from "react";

const Login = () => {
  const [isLoginMode, setIsLoginMode] = useState(true);

  return (
    <div className="w-full max-w-md bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-2xl border border-white/40">
      {/* Header title */}
      <div className="flex justify-center mb-6">
        <h2 className="text-3xl font-bold text-center text-slate-800">
          {isLoginMode ? "Login" : "Sign Up"}
        </h2>
      </div>

      {/* Tab controls */}
      <div className="relative flex h-12 mb-8 border border-slate-200 rounded-full overflow-hidden bg-slate-100">
        <button
          type="button"
          onClick={() => setIsLoginMode(true)}
          className={`w-1/2 text-base font-semibold transition-all duration-300 z-10 ${
            isLoginMode ? "text-white" : "text-slate-700"
          }`}
        >
          Login
        </button>

        <button
          type="button"
          onClick={() => setIsLoginMode(false)}
          className={`w-1/2 text-base font-semibold transition-all duration-300 z-10 ${
            !isLoginMode ? "text-white" : "text-slate-700"
          }`}
        >
          Sign Up
        </button>

        <div
          className={`absolute top-0 h-full w-1/2 rounded-full bg-gradient-to-r from-indigo-600 via-sky-500 to-cyan-400 transition-all duration-300 ${
            isLoginMode ? "left-0" : "left-1/2"
          }`}
        ></div>
      </div>

      {/* Form section */}
      <form className="space-y-5">
        {!isLoginMode && (
          <input
            type="text"
            placeholder="Name"
            required
            className="w-full p-3 bg-transparent border-b-2 border-slate-300 outline-none focus:border-sky-500 placeholder-slate-400"
          />
        )}

        <input
          type="email"
          placeholder="Email"
          required
          className="w-full p-3 bg-transparent border-b-2 border-slate-300 outline-none focus:border-sky-500 placeholder-slate-400"
        />

        <input
          type="password"
          placeholder="Password"
          required
          className="w-full p-3 bg-transparent border-b-2 border-slate-300 outline-none focus:border-sky-500 placeholder-slate-400"
        />

        {!isLoginMode && (
          <input
            type="password"
            placeholder="Confirm Password"
            required
            className="w-full p-3 bg-transparent border-b-2 border-slate-300 outline-none focus:border-sky-500 placeholder-slate-400"
          />
        )}

        {isLoginMode && (
          <div className="text-right">
            <p className="text-sky-600 hover:underline cursor-pointer">
              Forgot Password?
            </p>
          </div>
        )}

        <button
          type="submit"
          className="w-full p-3 bg-gradient-to-r from-indigo-600 via-sky-500 to-cyan-400 text-white rounded-full text-lg font-semibold hover:scale-[1.02] transition duration-300 shadow-md"
        >
          {isLoginMode ? "Login" : "Sign Up"}
        </button>

        <p className="text-center text-slate-600">
          {isLoginMode ? "Don't have an account? " : "Already have an account? "}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              setIsLoginMode(!isLoginMode);
            }}
            className="text-sky-600 font-medium hover:underline"
          >
            {isLoginMode ? "Sign up now" : "Login"}
          </a>
        </p>
      </form>
    </div>
  );
};

export default Login;