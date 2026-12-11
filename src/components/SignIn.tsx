import { useForm, SubmitHandler } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Textfield from "./Textfield";

import bcSignIn from "../assets/images/bcSignIn.jpg";
import logo from "../assets/images/logo.png";

type SignInFormValues = {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const schema = yup.object({
  fullName: yup.string().required("Full name is required"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup.string().required("Password is required"),
  confirmPassword: yup
    .string()
    .oneOf([yup.ref("password")], "Passwords must match")
    .required("Confirm password is required"),
});

function SignIn() {
  const {
    handleSubmit,
    formState: { errors },
    control,
    reset,
  } = useForm<SignInFormValues>({
    defaultValues: {
      fullName: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
    resolver: yupResolver(schema),
  });

  const onSubmit: SubmitHandler<SignInFormValues> = async (data) => {
    try {
      const response = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (response.ok) {
        const userFullName = result.fullName || data.fullName;
        localStorage.setItem("userName", userFullName);

        alert("Registration successful ✅");
        reset();

        window.location.href = "/";
      } else {
        alert(result.message || "Registration failed");
        reset();
      }
    } catch (error) {
      console.error("Error:", error);
      alert("Server connection error");
    }
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img
          src={bcSignIn}
          alt="Cinematic background"
          className="w-full h-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-black/46"></div>
      </div>

      <div className="relative z-10 max-w-md w-full p-8 bg-gray-900 rounded-lg bg-opacity-90 backdrop-blur-sm">
        <div className="flex justify-center mb-6">
          <img src={logo} alt="Cinestream Logo" className="h-12" />
        </div>

        <h2 className="text-2xl font-semibold mb-6 text-white">Sign up</h2>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Textfield
            errors={errors}
            control={control}
            label="Full Name"
            name="fullName"
            className="bg-gray-800 text-white border-gray-700 focus:ring-red-500"
          />
          <Textfield
            errors={errors}
            control={control}
            label="Email"
            name="email"
            className="bg-gray-800 text-white border-gray-700 focus:ring-red-500"
          />
          <Textfield
            errors={errors}
            label="Password"
            name="password"
            type="password"
            control={control}
            className="bg-gray-800 text-white border-gray-700 focus:ring-red-500"
          />
          <Textfield
            errors={errors}
            label="Confirm Password"
            name="confirmPassword"
            type="password"
            control={control}
            className="bg-gray-800 text-white border-gray-700 focus:ring-red-500"
          />

          <button
            type="submit"
            className="w-full bg-red-600 hover:bg-red-700 transition-colors text-white py-3 rounded font-semibold shadow-lg"
          >
            Sign Up
          </button>
        </form>
      </div>
    </div>
  );
}

export default SignIn;
