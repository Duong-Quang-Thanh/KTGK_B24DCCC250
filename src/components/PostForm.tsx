import { useState, useEffect } from "react";
import { Post } from "../data";
import { useNavigate } from "react-router-dom";

interface PostFormProps {
  initialData?: Post;
  onSubmit: (post: Post) => void;
}

const PostForm = ({ initialData, onSubmit }: PostFormProps) => {
  const navigate = useNavigate();
  const [title, setTitle] = useState(initialData?.title || "");
  const [author, setAuthor] = useState(initialData?.author || "");
  const [thumbnail, setThumbnail] = useState(initialData?.thumbnail || "");
  const [content, setContent] = useState(initialData?.content || "");
  const [category, setCategory] = useState(initialData?.category || "Công nghệ");

  const handleSubmit = () => {
    if (title.length < 10) return alert("Tiêu đề ít nhất 10 ký tự");
    if (author.length < 3) return alert("Tác giả ít nhất 3 ký tự");
    if (content.length < 50) return alert("Nội dung ít nhất 50 ký tự");

    onSubmit({
      id: initialData?.id || Date.now(),
      title,
      author,
      thumbnail,
      content,
      category,
      date: initialData?.date || new Date().toISOString().split("T")[0],
    });
    alert(initialData ? "Cập nhật thành công!" : "Đăng bài thành công!");
    navigate(initialData ? `/posts/${initialData.id}` : "/");
  };

  return (
    <div>
      <div>
        <label>Tiêu đề:</label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div>
        <label>Tác giả:</label>
        <input value={author} onChange={(e) => setAuthor(e.target.value)} />
      </div>
      <div>
        <label>Thumbnail URL:</label>
        <input value={thumbnail} onChange={(e) => setThumbnail(e.target.value)} />
      </div>
      <div>
        <label>Nội dung:</label>
        <textarea rows={10} value={content} onChange={(e) => setContent(e.target.value)} />
      </div>
      <div>
        <label>Category:</label>
        <select value={category} onChange={(e) => setCategory(e.target.value)}>
          <option>Công nghệ</option>
          <option>Du lịch</option>
          <option>Ẩm thực</option>
          <option>Đời sống</option>
          <option>Khác</option>
        </select>
      </div>
      <button onClick={handleSubmit}>{initialData ? "Cập nhật" : "Đăng bài"}</button>
      <button onClick={() => navigate(initialData ? `/posts/${initialData.id}` : "/")}>
        Hủy
      </button>
    </div>
  );
};

export default PostForm;
