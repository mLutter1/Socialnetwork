import Link from "next/link";
import ProfileImage from "./profileImage";
import Image from "next/image";
import { IoChatboxOutline } from "react-icons/io5";
import UploadImage from "./images";

function RenderMore(posts) {
  const maxPostsToShow = 3;
  const postsToShow = posts.slice(0, maxPostsToShow);

  return (
    <div>
      {/* Render few posts */}
      {postsToShow.map((post) => (
        <div key={post.postId} className="tile p-5 my-4">
          <a
            className="flex flex-row items-center font-semibold"
            href={`/profile/${post.nickname}`}
          >
            <ProfileImage
              alt={post.subject}
              width={100}
              height={100}
              size={40}
              avatar={"/avatar/" + post.userId}
              className={"avatar mr-3 h-11 w-11"}
            />
            {post.nickname || "loading..."}
          </a>
          <h1 className="mt-3 text-lg font-bold">{post.subject}</h1>
          <p>{post.content}</p>
          {post.image ? (
            <UploadImage
              upload={"/image/" + post.image}
              alt="post image"
              width={500}
              height={500}
              className="mt-3 w-full max-h-96 rounded-xl object-cover"
            />
          ) : null}
          <Link
            href={`${encodeURIComponent(groupTitle)}/group-post/${post.Id}`}
            title="comments"
          >
            <IoChatboxOutline />
          </Link>
        </div>
      ))}

      {/* Show more & create new post */}
      <div className="text-center mt-4">
        <Link
          href={`/group/${encodeURIComponent(groupTitle)}/group-post`}
          className="link"
        >
          Show more & Create new post
        </Link>
      </div>
    </div>
  );
}

const RenderList = ({ items, showMoreState, setShowMoreState, type }) => {
  return (
    <>
      <ul className="list-disc pl-5 marker:text-txtColor">
        {(showMoreState ? items : items.slice(0, 4)).map((item, index) => (
          <li key={index}>
            <Link
              href={`/${
                type === "event"
                  ? "events"
                  : type === "group"
                  ? "group"
                  : "profile"
              }/${item}`}
              className="font-medium hover:text-accent transition-colors"
            >
              {item}
            </Link>
          </li>
        ))}
      </ul>
      {items.length > 4 && showMore(showMoreState, setShowMoreState)}
    </>
  );
};

const showMore = (state, setState) => {
  return (
    <button
      onClick={() => setState(!state)}
      className="mt-2 flex items-center text-sm font-medium text-accent hover:text-accentDark"
    >
      {state ? "Show Less" : "Show More"}
      <span className={`ml-1 transform ${state ? "rotate-180" : ""}`}>▼</span>
    </button>
  );
};

export default RenderList;
