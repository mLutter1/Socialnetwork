"use client";

import FetchFromBackend from "@/lib/fetch";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/authShell";

const Req = () => <span className="text-rose-500">*</span>;

export default function Register() {
  const [ErrorMsg, setErrorMsg] = useState(null);
  const router = useRouter();
  const OnSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const res = await FetchFromBackend("/register", {
      method: "POST",
      headers: {},
      body: formData,
    });
    if (res.ok) {
      window.location.href = "/login";
    } else {
      alert(await res.text());
    }
  };
  return (
    <AuthShell
      wide
      title="Create your account"
      subtitle="It only takes a minute."
    >
      <form onSubmit={OnSubmit} className="grid grid-cols-2 gap-x-4 gap-y-4">
        <div className="col-span-2">
          <label htmlFor="nickname" className="mb-1.5 block">
            Nickname
          </label>
          <input type="text" id="nickname" name="nickname" className="input" />
        </div>
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="email" className="mb-1.5 block">
            Email <Req />
          </label>
          <input type="email" id="email" name="email" required className="input" />
        </div>
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="password" className="mb-1.5 block">
            Password <Req />
          </label>
          <input
            type="password"
            id="password"
            name="password"
            required
            className="input"
          />
        </div>
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="firstname" className="mb-1.5 block">
            First name <Req />
          </label>
          <input
            type="text"
            id="firstname"
            name="firstname"
            required
            className="input"
          />
        </div>
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="lastname" className="mb-1.5 block">
            Last name <Req />
          </label>
          <input
            type="text"
            id="lastname"
            name="lastname"
            required
            className="input"
          />
        </div>
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="dob" className="mb-1.5 block">
            Date of birth <Req />
          </label>
          <input type="date" id="dob" name="dob" required className="input" />
        </div>
        <div className="col-span-2 sm:col-span-1">
          <label htmlFor="avatar" className="mb-1.5 block">
            Avatar
          </label>
          <input type="file" id="avatar" name="avatar" className="w-full pt-1" />
        </div>
        <div className="col-span-2">
          <label htmlFor="aboutme" className="mb-1.5 block">
            About me
          </label>
          <textarea
            id="aboutme"
            name="aboutme"
            placeholder="Tell people a little about yourself"
            className="input"
          />
        </div>
        <button type="submit" className="btn-primary col-span-2 w-full py-2.5">
          Create account
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        Already have an account?{" "}
        <a href="/login" className="link">
          Log in
        </a>
      </p>
    </AuthShell>
  );
}
