import { Post } from "../data";
import { useNavigate } from "react-router-dom";

interface PostCardProps {
  post: Post;
  onDelete: (id: number) => void;
}

const PostCard = ({ post, onDelete }: PostCardProps) => {
  const navigate = useNavigate();

  return (
    <div style={{ border: "1px solid #ccc", padding: 10, width: 300 }}>
      <img src={post.thumbnail} alt={post.title} width="100%" height={150} />
      <h3>{post.title}</h3>
      <p>Tác giả: {post.author}</p>
      <p>Ngày: {post.date}</p>
      <p>{post.content.substring(0, 100)}...</p>
      <button onClick={() => navigate(`/posts/${post.id}`)}>Đọc thêm</button>
      <button
        onClick={() => {
          if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
            onDelete(post.id);
          }
        }}
      >
      </button>
    </div>
  );
};

export default PostCard;

