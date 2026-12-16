"use client";
import FetchFromBackend from "@/lib/fetch";
import { useEffect, useState } from "react";
import Image from "next/image";
import ProfileImage from "@/components/profileImage";
import CreateComment from "@/components/createComment";
import Fetchnickname from "@/lib/fetchNickName";

export default function Posts({ params }) {
  const [post, setPost] = useState({});
  const [nickname, setNickname] = useState("");
  const [commentNN, setCommentNN] = useState({});
  useEffect(() => {
    const fetchPost = async () => {
      try {
        const path = `/post/${params.postid}`;
        const res = await FetchFromBackend(path, {
          method: "GET",
        });
        const jsonData = await res.json();
        console.log(jsonData);
        setPost(jsonData);
      } catch (error) {
        console.error(error);
      }
    };
    fetchPost();
  }, [params.postid]);

  useEffect(() => {
    const findNickname = async () => {
      const id = post.userId;
      try {
        const res = await Fetchnickname(id);
        const textData = await res.text();
        setNickname(textData);
      } catch (error) {
        console.error(`Error fetching nickname for userId ${id}:`, error);
      }
    };

    if (post.userId) {
      findNickname();
    }
  }, [post]);

  useEffect(() => {
    const findNickname = async () => {
      const comments = post.comments || [];

      const ids = [...new Set(comments.map((p) => p.userId))];
      console.log(ids);
      const commentNNmap = {};

      for (const userId of ids) {
        console.log("userid in comments", userId);
        try {
          const res = await Fetchnickname(userId);
          const textData = await res.text();
          commentNNmap[userId] = textData;
          console.log("this is textdata from commetns ids", commentNNmap);
        } catch (error) {
          console.error(`Error fetching nickname for userId ${userId}:`, error);
        }
      }

      setCommentNN(commentNNmap);
    };
    const com = post.comments || [];
    if (com.length > 0) {
      findNickname();
    }
  }, [post.comments]);

  return (
    <>
      {post && (
        <div key={post.postId} className="tile p-5 my-4">
          <a
            className="flex flex-row items-center font-semibold"
            href={`/profile/${post.userId}`}
          >
            <ProfileImage
              alt={post.subject}
              width={100}
              height={100}
              size={40}
              avatar={"http://localhost:8080/avatar/" + post.userId}
              className={"avatar mr-3 h-11 w-11"}
            />
            {nickname || "loading..."}
          </a>
          <h1 className="mt-3 text-lg font-bold">{post.subject}</h1>
          <p>{post.content}</p>
          {post.image ? (
            <Image
              src={"http://localhost:8080/image/" + post.image}
              alt="post image"
              width={500}
              height={500}
              className="mt-3 max-h-56 w-auto rounded-xl object-cover"
            />
          ) : (
            ""
          )}
        </div>
      )}
      <CreateComment postId={params.postid} />
      {post &&
        post.comments &&
        post.comments.map((comment) => (
          <div
            key={comment.commentId}
            className="tile p-4 my-3"
          >
            <a
              className="flex flex-row items-center font-semibold"
              href={`/profile/${comment.userId}`}
            >
              <ProfileImage
                alt={comment.subject}
                width={100}
                height={100}
                size={40}
                avatar={"http://localhost:8080/avatar/" + comment.userId}
                className={"avatar mr-3 h-11 w-11"}
              />
              {commentNN[comment.userId] || "loading..."}
            </a>
            <p>{comment.content}</p>
            {comment.image ? (
              <Image
                src={"http://localhost:8080/image/" + comment.image}
                alt="comment image"
                width={500}
                height={500}
                className="mt-3 max-h-56 w-auto rounded-xl object-cover"
              />
            ) : (
              ""
            )}
          </div>
        ))}
    </>
  );
}
