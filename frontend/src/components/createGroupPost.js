"use client";

import { useState, useEffect } from "react";
import FetchFromBackend from "@/lib/fetch";

export default function CreateGroupPost({
  loggedInUsername,
  loggedInUserID,
  groupTitle,
  onPostSubmit,
  showPopup,
}) {
  const [postTitle, setPostTitle] = useState("");
  const [postBody, setPostBody] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      const form = new FormData(e.target);
      form.append("groupname", groupTitle);
      form.append("user_id", loggedInUserID);
      form.append("nickname", loggedInUsername);

      console.log([...form.entries()]);

      FetchFromBackend("/create_group_post", {
        method: "POST",
        credentials: "include",
        body: form,
      });
    } catch (error) {
      console.error(error);
    }

    // clear form
    setPostTitle("");
    setPostBody("");

    showPopup(false, "Post created successfully!", 3000);

    // update posts
    if (onPostSubmit) {
      setTimeout(async () => {
        await onPostSubmit(groupTitle);
      }, 1000);
    }
  }

  return (
    <div className="mt-4 mb-4">
      <div
        className={
          "transition-max-height duration-500 ease-in-out overflow-hidden max-h-screen w-full"
        }
      >
        <form
          id="CreateGroupPost"
          className="card flex flex-col justify-center gap-1 p-6"
          onSubmit={handleSubmit}
          encType="multipart/form-data"
        >
          {/* Post Title */}
          <label
            htmlFor="postTitle"
            className="mb-1 text-sm font-semibold text-slate-600"
          >
            Post Title <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            id="postTitle"
            name="postTitle"
            placeholder="Enter post title"
            value={postTitle}
            onChange={(e) => setPostTitle(e.target.value)}
            required
            className="input mb-4"
          />

          {/* Post Content */}
          <label
            htmlFor="postBody"
            className="mb-1 text-sm font-semibold text-slate-600"
          >
            Post Body <span className="text-red-500">*</span>
          </label>
          <textarea
            id="postBody"
            name="postBody"
            placeholder="Enter post body"
            value={postBody}
            onChange={(e) => setPostBody(e.target.value)}
            required
            className="input mb-4"
          ></textarea>

          {/* Image Uploader */}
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
            accept=".png, .jpg, .jpeg, .gif"
            className="mb-4 w-full rounded-xl border border-dashed border-brdr bg-secondary/50 p-3"
          />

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
