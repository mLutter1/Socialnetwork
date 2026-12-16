"use client";

import TopBar from "@/components/topbar";
import SideBar from "@/components/sidebar";
import CreatePost from "@/components/createPost";
import FetchFromBackend from "@/lib/fetch";
import Image from "next/image";
import { useEffect, useState } from "react";
import ProfileImage from "@/components/profileImage";
import { IoChatboxOutline } from "react-icons/io5";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FetchCredential from "@/lib/fetchCredential";
import Fetchnickname from "@/lib/fetchNickName";
import WsClient from "@/lib/wsClient";
import { useRef } from "react";
import UploadImage from "@/components/images";

export default function Home() {
  const [post, setPost] = useState(0);
  const [nickname, setNickname] = useState({});
  const router = useRouter();
  const ws = useRef(null);
  console.log("ENV", process.env.go_api)

  useEffect(() => {
    const load = async () => {
      const wsClient = await WsClient();
      ws.current = wsClient;

      ws.current.onmessage = (event) => {
        const eventData = event.data
        const parsedData = JSON.parse(eventData)
        if (parsedData.type === "group_invite") {
          alert(`New invite to group, go to groups page to see it`)
        }
      };
    };
    load();
  }, []);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const res = await FetchFromBackend("/", {
          method: "GET",
          credentials: "include"
        });
        const jsonData = await res.json();
        console.log("posts", jsonData);
        setPost(jsonData);
      } catch (error) {
        console.error(error);
      }
    };
    fetchPosts();
  }, []);

  useEffect(() => {
    const findNickname = async () => {
      const ids = [...new Set(post.map((p) => p.userId))];
      const nicknameMap = {};

      for (const userId of ids) {
        try {
          const res = await Fetchnickname(userId);
          const textData = await res.text();
          nicknameMap[userId] = textData;
        } catch (error) {
          console.error(`Error fetching nickname for userId ${userId}:`, error);
        }
      }

      setNickname(nicknameMap);
    };
    if (post.length > 0) {
      findNickname();
    }
  }, [post]);

  useEffect(() => {
    const checkLogin = async () => {
      try {
        const res = await FetchCredential();
        if (res.username === "") {
          router.push("/login");
        } else {
          // set login info from local storage
          localStorage.setItem("userID", await res.id);
          localStorage.setItem("user", await res.username);
        }
      } catch (error) {
        console.error("error checking login", error);
      }
    };
    checkLogin();
  }, [router]);

  return (
    <>
      <TopBar />
      <div className="mx-auto flex max-w-7xl gap-6 px-4 py-6 sm:px-6">
        <SideBar />
        <main className="min-w-0 flex-1">
          <div className="mx-auto max-w-2xl">
            <div className="mb-6">
              <h1 className="text-2xl font-bold tracking-tight">Home</h1>
              <p className="text-sm text-muted">
                What&apos;s happening with the people you follow
              </p>
            </div>
            <CreatePost type="Post" />
            {post.length > 0 ? (
              post.map((post) => (
                <article key={post.postId} className="card my-4 p-5">
                  <a
                    className="flex w-fit flex-row items-center font-semibold hover:text-accent transition-colors"
                    href={`/profile/${nickname[post.userId]}`}
                  >
                    <ProfileImage
                      alt={post.subject}
                      width={100}
                      height={100}
                      size={40}
                      avatar={"/avatar/" + post.userId}
                      className={"avatar mr-3 h-11 w-11"}
                    />
                    {nickname[post.userId] || "loading..."}
                  </a>
                  <h2 className="mt-4 text-lg font-bold">{post.subject}</h2>
                  <p className="mt-1 whitespace-pre-line leading-relaxed text-slate-700">
                    {post.content}
                  </p>
                  {post.image ? (
                    <UploadImage
                      upload={"/image/" + post.image}
                      alt="post image"
                      width={500}
                      height={500}
                      className="mt-4 w-full max-h-[28rem] rounded-xl object-cover"
                    />
                  ) : (
                    ""
                  )}
                  <div className="mt-4 border-t border-brdr pt-3">
                    <Link
                      href={`/post/${post.postId}`}
                      title="comments"
                      className="inline-flex items-center gap-2 rounded-lg px-2 py-1 text-sm font-medium text-muted transition-colors hover:bg-accentSoft hover:text-accent"
                    >
                      <IoChatboxOutline size={18} />
                      Comments
                    </Link>
                  </div>
                </article>
              ))
            ) : (
              <div className="card p-10 text-center">
                <p className="font-semibold">No posts yet</p>
                <p className="mt-1 text-sm text-muted">
                  Be the first to share something!
                </p>
              </div>
            )}
          </div>
        </main>
      </div>
    </>
  );
}
