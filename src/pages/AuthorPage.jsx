import { useParams } from "react-router-dom";
import postsData from "../data/posts.json";
import PostCard from "../components/Postcard";

function unslugify(slug) {
  return slug.replace(/-/g, " ");
}

function AuthorPage() {
  const { slug } = useParams();
  const authorName = unslugify(slug);

  const authorPosts = postsData.filter(
    (post) => post.author.toLowerCase() === authorName.toLowerCase()
  );

  return (
    <div>
      <h1>Posts by {authorName}</h1>

      {authorPosts.map((post) => (
        <PostCard key={post.id} post={post} />
      ))}
    </div>
  );
}

export default AuthorPage;
