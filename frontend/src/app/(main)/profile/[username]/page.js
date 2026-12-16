"use client";
import { useEffect, useState } from "react";
import ProfileImage from "@/components/profileImage";
import { Select } from "@headlessui/react";
import FetchFromBackend from "@/lib/fetch";
import formatDate from "@/lib/formatDate";
import ProfilePrivacyToggle from "@/components/profilePrivacyToggle";
import { FollowRequest } from "@/lib/wsClient";
import { useRef } from "react";
import WsClient from "@/lib/wsClient";
import Fetchnickname from "@/lib/fetchNickName";
import Link from "next/link";
import fetchCredential from "@/lib/fetchCredential";
import { useRouter } from "next/navigation";

export default function Profile({ params }) {
  const { username } = params;
  // const [loggedInUsername, setLoggedInUsername] = useState(
  //   localStorage.getItem("user")
  // );
  // doesnt seem to work for me :/
  const [loggedInUsername, setLoggedInUsername] = useState(null);
  const [userData, setUserData] = useState(null);
  const [posts, setPosts] = useState([]);
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [option, setOption] = useState("public");
  const [isOwner, setIsOwner] = useState(false);
  const [userNotFound, setUserNotFound] = useState(false);
  const [isPrivateProfile, setIsPrivateProfile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [followsUser, setFollowsUser] = useState(false);
  const ws = useRef(null);
  const router = useRouter();

  // TODO: check the profile is own (compare login info and the page path)
  // show profile & option for change profile public/private
  // if the profile is not own, check the profile is public/private

  const sendFollowRequest = async () => {
    if (ws.current) {
      console.log("sending follow request");
      const user = await fetchCredential();
      const id = await user.id; //int
      const followingId = await userData.id; //int
      const publicProfile = userData.public;
      id === followingId
        ? alert("You can't follow yourself")
        : ws.current.send(
            JSON.stringify({
              type: "follow_request",
              payload: new FollowRequest(
                "" + user.id,
                "" + followingId,
                publicProfile
              ), //user.id is converted to string
            })
          );
      alert("sending follow request");
      window.location.reload();
    }
  };

  const unFollowUser = async () => {
    const user = await fetchCredential();
    const followingId = await user.id;
    const data = { follower_id: followingId, followee_id: userData.id };
    const res = await FetchFromBackend("/unfollow", {
      method: "POST",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });
    console.log("responce", res);
    if (!res.ok) {
      alert("unfollowing User failed");
    } else {
      alert("Successfully unfollowed user");
      window.location.reload();
    }
  };

  // set up websocket
  useEffect(() => {
    const load = async () => {
      const wsClient = await WsClient();
      ws.current = wsClient;

      ws.current.onmessage = (event) => {
        if (event.type === "follow_request") {
          alert(`Message received: ${event.data}`);
        }
      };
    };
    load();
  }, []);

  // fetch user information
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setIsOwner(false);
      setUserNotFound(false);
      console.log(`starting process for ${username}`);

      try {
        // fetch user information from database
        const userResponse = await FetchFromBackend(`/profile/${username}`, {
          method: "GET",
        });
        // show message when the user is not found
        if (!userResponse.ok) {
          console.log(`Failed to fetch ${username}`);
          setUserNotFound(true);
          setLoading(false);
          return;
        }
        const user = await userResponse.json();
        console.log("User Data:", user);
        console.log("User Data:", user.user.nickname);

        const loggedUser = await fetchCredential();
        // login user & the user is same (own profile)
        if (loggedUser.username === user.user.nickname) {
          setIsOwner(true);
        }

        setUserData(user.user);
        setPosts(user.posts);

        const following = await FetchFromBackend(
          `/following/${user.user.nickname}`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const followingUsers = await following.json();

        setFollowing(followingUsers);

        const followers = await FetchFromBackend(
          `/followers/${user.user.nickname}`,
          {
            method: "GET",
            credentials: "include",
          }
        );

        const followerUsers = await followers.json();

        setFollowers(followerUsers);

        if (followerUsers.some((obj) => obj.nickname === loggedUser.username)) {
          setFollowsUser(true);
        }
        // TODO: fetch followers & followings
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [username]);

  // show loading message while the process is going on
  if (loading) {
    return <div>Loading...</div>;
  }

  // when the user not found
  if (userNotFound) {
    return <div>The user doesnt exist.</div>;
  }

  // for private profile
  if (!isOwner && userData && !userData.public && !followsUser) {
    return (
      <div className="flex flex-col items-center py-12 text-center">
        <div className="grid h-14 w-14 place-items-center rounded-full bg-accentSoft text-2xl">🔒</div>
        <p className="mt-4 text-lg font-semibold">This profile is private</p>
        <p className="mt-1 text-sm text-muted">Follow this user to see their posts and info.</p>
        <button className="btn-primary mt-5" onClick={sendFollowRequest}>Send follow request</button>
      </div>
    );
  }

  // show profile (public)
  return (
    <div className="profile-page">
      <div className="-mx-6 -mt-6 mb-16 h-32 rounded-t-2xl bg-gradient-to-r from-indigo-500 via-indigo-400 to-sky-400 sm:-mx-8 sm:-mt-8" />
      <div className="-mt-28 flex flex-row flex-wrap items-end gap-4">
        {
          <ProfileImage
            alt="Profile Image"
            width={100}
            height={100}
            size={40}
            avatar={"/avatar/" + userData.id}
            className={"avatar h-28 w-28 !ring-4"}
          />
        }
        <div className="flex-1 pb-1">
          <h1 className="text-3xl font-bold tracking-tight">{userData.nickname}</h1>
          <p className="text-muted">
            {userData.firstname} {userData.lastname}
          </p>
          <p className="text-sm text-muted">
            {userData.email} · Born {formatDate(userData.dob)}
          </p>
        </div>
        {isOwner ? (
          ""
        ) : followsUser ? (
          <button className="btn-secondary mb-1" onClick={unFollowUser}>Unfollow</button>
        ) : (
          <button className="btn-primary mb-1" onClick={sendFollowRequest}>Follow</button>
        )}
      </div>
      {isOwner && (
        <div className="mt-6">
          <ProfilePrivacyToggle
            initialPublicStatus={userData.public}
            username={username}
          />
        </div>
      )}
      <div>
        <h2 className="mt-8 mb-3 section-title">About Me</h2>
        <p className="text-muted">{userData.aboutMe}</p>
      </div>
      <div>
        <h2 className="mt-8 mb-3 section-title">Posts</h2>
        {posts.length === 0 ? (
          <p className="text-muted">No posts yet</p>
        ) : (
          <ul>
            {posts.map((post) => (
              <li className="text-muted" key={post.postId}>
                <Link
                  href={`/post/${post.postId}`}
                  title={post.subject}
                  className="link"
                >
                  {post.subject}, {formatDate(post.creationDate)}
                </Link>
              </li>
            ))}
          </ul>
        )}
        <h2 className="mt-8 mb-3 section-title">Following</h2>
        {following.length === 0 ? (
          <p className="text-muted">You are not following anybody</p>
        ) : (
          <ul>
            {following.map((user) => (
              <li className="text-muted" key={user.id}>
                <Link
                  href={`/profile/${user.nickname}`}
                  title={user.nickname}
                  className="link"
                >
                  {user.nickname}
                </Link>
              </li>
            ))}
          </ul>
        )}
        <h2 className="mt-8 mb-3 section-title">Followers</h2>
        {followers.length === 0 ? (
          <p className="text-muted">You dont have any followers</p>
        ) : (
          <ul>
            {followers.map((user) => (
              <li className="text-muted" key={user.id}>
                <Link
                  href={`/profile/${user.nickname}`}
                  title={user.nickname}
                  className="link"
                >
                  {user.nickname}
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
