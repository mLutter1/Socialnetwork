"use client";

import Link from "next/link";
import { IoHomeOutline } from "react-icons/io5";
import { MdOutlineGroups } from "react-icons/md";
import { IoChatboxOutline } from "react-icons/io5";
import { IoIosNotificationsOutline } from "react-icons/io";
import { CgProfile } from "react-icons/cg";
import { IoLogOutOutline } from "react-icons/io5";
import { useEffect, useState } from "react";
import FetchFromBackend from "@/lib/fetch";
import { usePathname, useRouter } from "next/navigation";

const links = [
  { name: "Home", href: "/", icon: IoHomeOutline },
  { name: "Groups", href: "/group", icon: MdOutlineGroups },
  { name: "Chat", href: "/messages", icon: IoChatboxOutline },
  {
    name: "Notifications",
    href: "/notifications",
    icon: IoIosNotificationsOutline,
  },
  {
    name: "Profile",
    href: (loggedInUsername) => `/profile/${loggedInUsername}`,
    icon: CgProfile,
  },
];

export default function TopBar() {
  const router = useRouter();
  const pathname = usePathname();
  const [loggedInUsername, setLoggedInUsername] = useState("");

  useEffect(() => {
    const nick = localStorage.getItem("user");
    setLoggedInUsername(nick);
  }, []);

  const Logout = async () => {
    try {
      const res = await FetchFromBackend("/logout", {
        method: "POST",
        credentials: "include",
      });
      if (res.status === 200) {
        console.log("Logout successful");

        // clear userdata from localStorage
        localStorage.clear();

        router.push("/login");
      } else {
        throw new Error("Logout failed");
      }
    } catch (error) {
      console.error(error);
    }
  };

  const isActive = (href, name) => {
    if (name === "Home") return pathname === "/";
    if (name === "Profile") return pathname?.startsWith("/profile");
    return pathname?.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-30 border-b border-brdr/70 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-sky-500 text-lg font-extrabold text-white shadow-md shadow-indigo-500/30">
            S
          </span>
          <span className="hidden text-lg font-bold tracking-tight sm:block">
            Social<span className="text-accent">Network</span>
          </span>
        </Link>

        <nav className="flex items-center gap-1">
          {links.map((link) => {
            const href =
              typeof link.href === "function"
                ? link.href(loggedInUsername)
                : link.href;
            const active = isActive(href, link.name);
            return (
              <Link
                title={link.name}
                href={href}
                key={link.name}
                className={`group flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium transition-colors ${
                  active
                    ? "bg-accentSoft text-accent"
                    : "text-muted hover:bg-secondary hover:text-txtColor"
                }`}
              >
                <link.icon size={22} />
                <span className="hidden lg:inline">{link.name}</span>
              </Link>
            );
          })}
        </nav>

        <button
          onClick={Logout}
          className="btn-secondary !px-3"
          title="Log out"
        >
          <IoLogOutOutline size={18} />
          <span className="hidden sm:inline">Log out</span>
        </button>
      </div>
    </header>
  );
}
