import { Link } from "react-router-dom";

function slugify(name) {
  return name.toLowerCase().replace(/\s+/g, "-");
}

function PostCard({ post }) {
  return (
    <div className="card">
      <h2>{post.title}</h2>
      <p>{post.description}</p>

      <p>
        Tags: {post.tags.join(", ")}
      </p>

      <p>
        Author:{" "}
        <Link to={`/author/${slugify(post.author)}`}>
          {post.author}
        </Link>
      </p>
    </div>
  );
}

export default PostCard;
