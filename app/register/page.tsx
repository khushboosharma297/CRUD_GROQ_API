"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });

  function handleChange(e: any) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleRegister() {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify(form)
    });

    if (res.ok) {
      alert("Registration Successful!");
      router.push("/login");
    }
  }

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="p-6 bg-white rounded-xl shadow-xl w-96">
        <h1 className="text-xl font-bold mb-4">Create Account</h1>

        <input
          name="name"
          placeholder="Full Name"
          className="input"
          value={form.name}
          onChange={handleChange}
        />

        <input
          name="email"
          placeholder="Email"
          className="input mt-3"
          value={form.email}
          onChange={handleChange}
        />

        <input
          name="password"
          type="password"
          placeholder="Password"
          className="input mt-3"
          value={form.password}
          onChange={handleChange}
        />

        <button
          onClick={handleRegister}
          className="btn-primary mt-4 w-full"
        >
          Register
        </button>

        <p className="text-sm mt-3 text-center">
          Already have an account?{" "}
          <span
            className="text-blue-600 cursor-pointer"
            onClick={() => router.push("/login")}
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}
