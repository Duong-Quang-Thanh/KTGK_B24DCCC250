import { useParams, useNavigate } from "react-router-dom";
import { Post, postsData } from "../data";

interface PostDetailProps {
  posts: Post[];
  onDelete: (id: number) => void;
}

const PostDetail = ({ posts, onDelete }: PostDetailProps) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const post = posts.find((p) => p.id === Number(id));

  if (!post) return <div>Bài viết không tồn tại</div>;

  return (
    <div>
      <img src={post.thumbnail} alt={post.title} width={400} />
      <h2>{post.title}</h2>
      <p>Tác giả: {post.author}</p>
      <p>Ngày: {post.date}</p>
      <p>Category: {post.category}</p>
      <p>{post.content}</p>
      <button onClick={() => navigate("/")}>Quay lại</button>
      <button onClick={() => navigate(`/posts/edit/${post.id}`)}>Chỉnh sửa</button>
      <button
        onClick={() => {
          if (window.confirm("Bạn có chắc muốn xóa bài viết này?")) {
            onDelete(post.id);
            navigate("/");
          }
        }}
      >
      </button>
    </div>
  );
};

export default PostDetail;
