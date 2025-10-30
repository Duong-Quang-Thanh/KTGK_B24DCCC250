import React, { useState } from "react";
import { Post, postsData } from "../data";
import PostCard from "./PostCard";

const PostList = () => {
  const [posts, setPosts] = useState<Post[]>(postsData);
  const [search, setSearch] = useState("");

  const handleDelete = (id: number) => {
    setPosts(posts.filter((p) => p.id !== id));
  };

  const filteredPosts = posts.filter((p) =>
    p.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h2>Tổng số bài viết: {filteredPosts.length}</h2>
      <input
        type="text"
        placeholder="Tìm kiếm theo tiêu đề"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {filteredPosts.map((post) => (
          <PostCard key={post.id} post={post} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
};

export default PostList;
