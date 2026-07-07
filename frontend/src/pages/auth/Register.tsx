import React from "react";
import { useForm } from "react-hook-form";
import axios from "../../api/axios";
import { useNavigate } from "react-router-dom";

type FormData = { name: string; email: string; password: string; role: "developer" | "client" };

export default function Register() {
  const { register, handleSubmit } = useForm<FormData>({ defaultValues: { role: "developer" } });
  const nav = useNavigate();

  async function onSubmit(data: FormData) {
    try {
      await axios.post("/auth/register", data);
      alert("Registered. Check email for verification (not implemented). Please login.");
      nav("/login");
    } catch (err) {
      console.error(err);
      alert("Registration failed");
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-md space-y-4">
        <h1 className="text-2xl font-semibold">Create an account</h1>
        <input {...register("name")} placeholder="Full name" className="input" />
        <input {...register("email")} placeholder="Email" className="input" />
        <input {...register("password")} type="password" placeholder="Password" className="input" />
        <select {...register("role")} className="input">
          <option value="developer">Developer</option>
          <option value="client">Client</option>
        </select>
        <button className="btn-primary w-full" type="submit">Register</button>
      </form>
    </div>
  );
}
