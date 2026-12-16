"use client";

import SideBar from "@/components/sidebar";
import TopBar from "@/components/topbar";
import FetchCredential from "@/lib/fetchCredential";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function DefaultLayout({ children }) {
  const router = useRouter();

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const res = await FetchCredential();
        if (res.id !== 0) {
          // get user info when login confirmed
          localStorage.getItem("userID");
          localStorage.getItem("user");
          return;
        }
        router.push("/login");
      } catch (error) {
        console.error("error checking login", error);
      }
      // clear userdata from localStorage
      localStorage.clear();
    };
    checkLogin();
  }, [router]);

  return (
    <>
      <TopBar />
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6">
        <SideBar />
        <main className="relative min-w-0 flex-1">
          <div className="card p-6 sm:p-8">{children}</div>
        </main>
      </div>
    </>
  );
}
