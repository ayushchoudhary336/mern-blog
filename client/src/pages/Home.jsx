import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import PostCard from "../components/PostCard";

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      const res = await fetch(
        `${import.meta.env.VITE_BACKEND_URL}/api/post/getPosts`
      );
      const data = await res.json();
      setPosts(data.posts);
    };
    fetchPosts();
  }, []);

  return (
    <div className="relative min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-800 text-white overflow-hidden">
      {/* Floating gradient balloons */}
      <div className="absolute -left-10 -top-10 opacity-20 animate-bounce">
        <div className="h-36 w-36 rounded-full bg-gradient-to-tr from-indigo-500 to-pink-500" />
      </div>
      <div className="absolute right-6 top-24 opacity-20 animate-[bounce_3s_infinite]">
        <div className="h-24 w-24 rounded-full bg-gradient-to-tr from-emerald-400 to-teal-500" />
      </div>
      <div className="absolute left-1/2 bottom-10 -translate-x-1/2 opacity-10 animate-[bounce_5s_infinite]">
        <div className="h-56 w-56 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500" />
      </div>

      <div className="relative z-10 flex flex-col gap-6 p-10 px-3 max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold lg:text-6xl pt-10 bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 to-teal-400">
          Welcome to ByteLines
        </h1>

        <p className="text-gray-300 text-xs sm:text-sm leading-relaxed max-w-2xl">
          ByteLines is your space to explore clean tutorials, practical coding
          guides, and real-world developer insights. Whether you're diving into
          web development, software engineering, or modern tech workflows —
          there's always something fresh waiting for you.
        </p>

        <Link
          to="/search"
          className="text-xs sm:text-sm text-teal-400 font-bold hover:underline hover:text-teal-300 transition"
        >
          View all posts
        </Link>

        <div className="p-3 rounded-xl bg-white/5 backdrop-blur-md border border-white/10" />
      </div>

      {/* Recent posts */}
      <div className="relative z-10 max-w-6xl mx-auto p-3 flex flex-col gap-8 py-10">
        {posts && posts.length > 0 && (
          <div className="flex flex-col gap-6">
            <h2 className="text-2xl font-semibold text-center text-gray-200">
              Recent Posts
            </h2>

            <div className="flex flex-wrap gap-4 justify-center">
              {posts.map((post) => (
                <PostCard key={post._id} post={post} />
              ))}
            </div>

            <Link
              to="/search"
              className="text-lg text-teal-400 hover:underline text-center hover:text-teal-300 transition"
            >
              View all posts
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
