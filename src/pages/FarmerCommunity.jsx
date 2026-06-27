import React, { useState } from "react";

function FarmerCommunity() {
  const [post, setPost] = useState("");
  const [posts, setPosts] = useState([
    {
      id: 1,
      name: "Ramesh Kumar",
      content: "My wheat crop has yellow leaves. Any suggestions?"
    },
    {
      id: 2,
      name: "Suresh Patel",
      content: "Today's tomato market price increased by ₹4/kg."
    }
  ]);

  const addPost = () => {
    if (!post.trim()) return;

    setPosts([
      {
        id: Date.now(),
        name: "You",
        content: post
      },
      ...posts
    ]);

    setPost("");
  };

  return (
    <div className="max-w-5xl mx-auto p-8">

      <h1 className="text-4xl font-bold text-green-600 mb-6">
        🌾 Farmer Community
      </h1>

      <div className="bg-white shadow-lg rounded-xl p-5 mb-8">
        <textarea
          className="w-full border p-3 rounded-lg"
          rows="4"
          placeholder="Share your farming experience..."
          value={post}
          onChange={(e) => setPost(e.target.value)}
        />

        <button
          onClick={addPost}
          className="mt-3 bg-green-600 text-white px-6 py-2 rounded-lg"
        >
          Post
        </button>
      </div>

      {posts.map((item) => (
        <div
          key={item.id}
          className="bg-white shadow-md rounded-xl p-5 mb-4"
        >
          <h3 className="font-bold text-lg">
            👨‍🌾 {item.name}
          </h3>

          <p className="mt-2">
            {item.content}
          </p>

          <div className="mt-3 flex gap-4 text-gray-500">
            <button>👍 Like</button>
            <button>💬 Comment</button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default FarmerCommunity;