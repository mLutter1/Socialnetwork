"use client";

import { useState, useEffect } from "react";
import { Select } from "@headlessui/react";
import FetchFromBackend from "@/lib/fetch";
import fetchCredential from "@/lib/fetchCredential";

export default function CreatePost() {
  const [option, setOption] = useState("public");
  const [followers, setFollowers] = useState([])

  function OnChange(e) {
    setOption(e.target.value);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      const form = new FormData(e.target);
      console.log("formcreatepost",)
      FetchFromBackend("/", {
        method: "POST",
        credentials: "include",
        body: form,
      })
      .then(() => window.location.reload())
    } catch (error) {
      console.error(error);
    }
  }

  useEffect(() => {
    const checkFollowers = async () => {
      const user = await fetchCredential()

      const followerRes = await FetchFromBackend(`/followers/${user.username}`, {
        method: "GET",
        credentials: "include"
      })
      const followersJson = await followerRes.json()
      setFollowers(followersJson)
      console.log("users current followers", followers, user.username)
    }
    checkFollowers()
  }, [])

  return (
    <div className="mb-4">
      <div
        className={
          "transition-max-height duration-500 ease-in-out overflow-hidden max-h-screen w-full"
        }
      >
        <form
          id="CreatePost"
          className="card flex flex-col justify-center gap-1 p-6"
          onSubmit={handleSubmit}
        >
          <h2 className="mb-4 text-base font-bold">Create a post</h2>
          <label
            htmlFor="postTitle"
            className="mb-1 text-sm font-semibold text-slate-600"
          >
            Title
          </label>
          <input
            type="text"
            id="postTitle"
            name="postTitle"
            placeholder="Enter post title"
            className="input mb-4"
          />

          <label
            htmlFor="postBody"
            className="mb-1 text-sm font-semibold text-slate-600"
          >
            What&apos;s on your mind?
          </label>
          <textarea
            id="postBody"
            name="postBody"
            placeholder="Enter post body"
            className="input mb-4"
          ></textarea>

          <label
            htmlFor="image"
            className="mb-1 text-sm font-semibold text-slate-600"
          >
            Upload Image
          </label>
          <input
            type="file"
            id="image"
            name="image"
            className="mb-4 w-full rounded-xl border border-dashed border-brdr bg-secondary/50 p-3"
          />
          <label
            htmlFor="privacy"
            className="mb-1 text-sm font-semibold text-slate-600"
          >
            Privacy
          </label>
          <Select
            name="privacy"
            className="input mb-4"
            aria-label="profile-type"
            value={option}
            onChange={OnChange}
          >
            <option value="public">Public</option>
            <option value="almost private">almost private</option>
            <option value="private">private</option>
          </Select>
          {option === "private" ? 
          <div className="mb-4 rounded-xl bg-secondary/60 p-4 space-y-2 text-sm">
            <p className="font-semibold text-slate-600">Choose which followers see this</p>
            {followers.map((follower) => (
            <div key={follower.id} className="flex items-center gap-2">
            <input type="checkbox" name="followers" value={follower.id} key={follower.id}/>
            {" " + follower.nickname}
            </div>
            )
            )}
          </div>
          : ""}
          <button
            type="submit"
            className="btn-primary w-full py-2.5"
          >
            Create Post
          </button>
        </form>
      </div>
    </div>
  );
}
