
"use client";
import { useState } from "react";
import { login } from "@/lib/auth";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const router=useRouter();

  async function handle() {
    await login(email,password);
    router.push("/dashboard");
  }

  return (
    <div className="p-8 space-y-2">
      <input placeholder="Email" onChange={e=>setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e=>setPassword(e.target.value)} />
      <button onClick={handle}>Login</button>
    </div>
  );
}
