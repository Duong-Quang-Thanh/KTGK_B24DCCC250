export interface Post {
  id: number;
  title: string;
  author: string;
  thumbnail: string;
  content: string;
  category: string;
  date: string;
}
export const postsData: Post[] = [
  {
    id: 1,
    title: "Khám phá React.js",
    author: "Nguyen Van A",
    thumbnail: "https://via.placeholder.com/150",
    content: "Nọi dung chi tiết về bài viết Js...",
    category: "Công nghệ",
    date: "2025-10-30",
  },
  {
    id: 2,
    title: "Du lịch Hạ Long",
    author: "Tran Thi B",
    thumbnail: "https://via.placeholder.com/150",
    content: "Hướng dẫn du lịch Hạ Long chi tiết...",
    category: "Du lịch",
    date: "2025-10-29",
  },
];

