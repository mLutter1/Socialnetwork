"use client";
import FetchFromBackend from "@/lib/fetch";
import { useRouter } from "next/navigation";
import AuthShell from "@/components/authShell";

export default function Login() {
  const router = useRouter();
  async function handleSubmit(e) {
    e.preventDefault();
    const formData = new FormData(e.target);
    const email = formData.get("email");
    const password = formData.get("password");
    console.log(email, password);

    try {
      const res = await FetchFromBackend("/login", {
        method: "POST",
        body: formData,
        credentials: "include",
      });
      if (res.status === 200) {
        console.log("Login successful");

        // clear login info from local storage
        localStorage.setItem("userID", res.userId);
        localStorage.setItem("user", res.username);

        router.push("/");
      } else {
        throw new Error(await res.text());
      }
    } catch (error) {
      console.error("error logging in", error);
      alert(error);
    }
  }

  return (
    <AuthShell title="Welcome back" subtitle="Log in to continue to your feed.">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label htmlFor="email" className="mb-1.5 block">
            Email or username
          </label>
          <input
            type="text"
            id="email"
            name="email"
            required
            placeholder="you@example.com"
            className="input"
          />
        </div>
        <div>
          <label htmlFor="password" className="mb-1.5 block">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            required
            placeholder="••••••••"
            className="input"
          />
        </div>
        <button type="submit" className="btn-primary w-full py-2.5">
          Log in
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-muted">
        Don&apos;t have an account?{" "}
        <a href="/register" className="link">
          Create one
        </a>
      </p>
    </AuthShell>
  );
}
