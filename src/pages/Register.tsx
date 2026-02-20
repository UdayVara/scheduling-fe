
import { useContext } from "react";
import { useForm } from "react-hook-form";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState,
  } = useForm();

  const errors:any = formState.errors;
  const isSubmitting:any = formState.isSubmitting;
  const onSubmit = async (data:any) => {
    try {
      const res = await api.post("/auth/register", data);
      login(res.data.data.access_token);
      navigate("/dashboard");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 to-gray-200 px-4">
      <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8 space-y-4">
        <h2 className="text-xl font-bold">Register</h2>

        {/* Email */}
        <div>
          <input
            className="border w-full p-2"
            placeholder="Email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+$/i,
                message: "Invalid email format",
              },
            })}
          />
          {errors?.email && (
            <p className="text-red-500 text-sm">{errors?.email?.message}</p>
          )}    
        </div>

        {/* Name */}
        <div>
          <input
            className="border w-full p-2"
            placeholder="Name"
            {...register("name", {
              required: "Name is required",
              minLength: {
                value: 3,
                message: "Name must be at least 3 characters",
              },
            })}
          />
          {errors?.name && (
            <p className="text-red-500 text-sm">{errors?.name?.message}</p>
          )}
        </div>

        {/* Password */}
        <div>
          <input
            type="password"
            className="border w-full p-2"
            placeholder="Password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
          />
          {errors?.password && (
            <p className="text-red-500 text-sm">{errors?.password?.message}</p>
          )}
        </div>

        <button
          onClick={handleSubmit(onSubmit)}
          disabled={isSubmitting}
          className="bg-black text-white w-full p-2 rounded disabled:opacity-50"
        >
          {isSubmitting ? "Registering..." : "Register"}
        </button>

        {/* Footer */}
        <p className="text-sm text-center text-gray-500">
          Already have an account?{" "}
          <span
            className="text-black font-medium cursor-pointer hover:underline"
            onClick={() => navigate("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}