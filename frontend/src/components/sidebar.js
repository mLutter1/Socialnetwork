"use client";

import FetchFromBackend from "@/lib/fetch";
import fetchCredential from "@/lib/fetchCredential";
import { useEffect, useState } from "react";
import { MdOutlineGroupAdd } from "react-icons/md";

export default function SideBar() {
  const [showMoreFollowing, setShowMoreFollowing] = useState(false);
  const [following, setFollowing] = useState([]);

  useEffect(() => {
    const getFollowing = async () => {
      const user = await fetchCredential();
      const res = await FetchFromBackend(`/following/${user.username}`, {
        method: "GET",
        credentials: "include",
      });
      const users = await res.json();
      setFollowing(users);
    };
    getFollowing();
  }, []);

  return (
    <aside className="hidden md:block w-64 shrink-0">
      <div className="sticky top-24 space-y-4">
        <div className="card p-4">
          <h2 className="section-title mb-3">Following</h2>
          <RenderList
            items={following}
            showMoreState={showMoreFollowing}
            setShowMoreState={setShowMoreFollowing}
            type="following"
          />
        </div>
        <a
          href="/group"
          className="card group flex items-center gap-3 p-4 transition hover:-translate-y-0.5 hover:shadow-lift"
        >
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-accentSoft text-accent transition group-hover:bg-accent group-hover:text-white">
            <MdOutlineGroupAdd size={22} />
          </span>
          <span>
            <span className="block font-semibold">Create a group</span>
            <span className="block text-xs text-muted">
              Bring people together
            </span>
          </span>
        </a>
      </div>
    </aside>
  );
}

const RenderList = ({ items, showMoreState, setShowMoreState, type }) => {
  const validItems = Array.isArray(items) ? items : [];
  let showMoreitems = showMoreState ? validItems : validItems.slice(0, 4);
  if (validItems.length === 0) {
    return (
      <p className="text-sm text-muted">
        You&apos;re not following anyone yet.
      </p>
    );
  }
  return (
    <>
      <ul className="space-y-1">
        {showMoreitems.flatMap((item, index) => {
          const label =
            type !== "event" && type !== "group" ? item.nickname : item;
          return (
            <li key={index}>
              <a
                href={`/${type === "event" ? "events" : type === "group" ? "groups" : "profile"}/${item.nickname}`}
                className="flex items-center gap-3 rounded-xl px-2 py-1.5 text-sm font-medium transition-colors hover:bg-secondary"
              >
                <span className="grid h-8 w-8 place-items-center rounded-full bg-gradient-to-br from-indigo-100 to-sky-100 text-xs font-bold uppercase text-accent">
                  {String(label || "?").charAt(0)}
                </span>
                <span className="truncate">{label}</span>
              </a>
            </li>
          );
        })}
      </ul>
      {validItems.length > 4 && showMore(showMoreState, setShowMoreState)}
    </>
  );
};

const showMore = (state, setState) => {
  return (
    <button
      onClick={() => setState(!state)}
      className="mt-2 flex items-center px-2 text-sm font-medium text-accent hover:text-accentDark"
    >
      {state ? "Show less" : "Show more"}
      <span
        className={`ml-1 text-[10px] transition-transform ${state ? "rotate-180" : ""}`}
      >
        ▼
      </span>
    </button>
  );
};
