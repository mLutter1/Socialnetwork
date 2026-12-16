"use client";
import FetchFromBackend from "@/lib/fetch";
import { useEffect, useState } from "react";

export default function CreateGroupPostComment({
  postId,
  loggedInUserID,
  loggedInUsername,
  onCommentSubmit,
  showPopup,
}) {
  const [commentBody, setCommentBody] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const form = new FormData(e.target);
      form.append("user_id", loggedInUserID);
      form.append("nickname", loggedInUsername);
      form.append("post_id", postId);

      const response = await FetchFromBackend(`/create_group_post_comment`, {
        method: "POST",
        credentials: "include",
        headers: {},
        body: form,
      });
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      // clear form
      setCommentBody("");

      showPopup(false, "Comment created successfully!", 3000);

      // update posts
      if (onCommentSubmit) {
        setTimeout(async () => {
          await onCommentSubmit(postId);
        }, 1000);
      }
    } catch (error) {
      console.error("Error submitting the form:", error);
    }
  };

  return (
    <div className="flex flex-col w-full">
      <form
        id="CreateComment"
        className="card flex flex-col justify-center gap-1 p-6"
        onSubmit={handleSubmit}
      >
        <label
          htmlFor="commentBody"
          className="mb-1 text-sm font-semibold text-slate-600"
        >
          {" "}
          Comment
        </label>
        <textarea
          id="commentBody"
          name="commentBody"
          placeholder="Enter comment body"
          value={commentBody}
          onChange={(e) => setCommentBody(e.target.value)}
          required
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
          accept=".png, .jpg, .jpeg, .gif"
          className="mb-4 w-full rounded-xl border border-dashed border-brdr bg-secondary/50 p-3"
        />
        <button
          type="submit"
          className="btn-primary w-full py-2.5"
        >
          Create Comment
        </button>
      </form>
    </div>
  );
}
