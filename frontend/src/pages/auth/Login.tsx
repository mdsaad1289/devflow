import React from "react";
import { useForm } from "react-hook-form";
import axios from "../../api/axios";
import { useNavigate } from "react-router-dom";

type FormData = {
  email: string;
  password: string;
};

export default function Login() {
  const { register, handleSubmit } = useForm<FormData>();
  const nav = useNavigate();

  async function onSubmit(data: FormData) {
    try {
      const res = await axios.post("/auth/login", data);
      // store access token in memory (TODO: secure storage strategy)
      // redirect based on role
      const role = res.data.data.user.role;
      if (role === "developer") nav("/developer");
      else nav("/client");
    } catch (err: any) {
      console.error(err?.response?.data || err);
      alert("Login failed");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md space-y-4">
        <h1 className="text-2xl font-semibold">Sign in to DevFlow</h1>
        <input {...register("email")} placeholder="Email" className="input" />
        <input {...register("password")} type="password" placeholder="Password" className="input" />
        <button className="btn-primary w-full" type="submit">Sign in</button>
      </form>
    </div>
  );
}
