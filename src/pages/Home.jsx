import { useState } from "react";
import postsData from "../data/posts.json";
import Header from "../components/Header";
import PostCard from "../components/Postcard";

function Home() {
  const [search, setSearch] = useState("");

  const filteredPosts = postsData.filter((post) =>
    post.title.toLowerCase().includes(search.toLowerCase()) ||
    post.description.toLowerCase().includes(search.toLowerCase()) ||
    post.tags.join(" ").toLowerCase().includes(search.toLowerCase()) ||
    post.author.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Header search={search} setSearch={setSearch} />

      {filteredPosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </>
  );
}

export default Home;
