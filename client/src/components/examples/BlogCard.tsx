import { BlogCard } from "../BlogCard";
import blogImage from "@assets/stock_images/coding_programming_d_f97cbd0a.jpg";

export default function BlogCardExample() {
  const mockPost = {
    id: "1",
    title: "Building Scalable React Applications",
    excerpt: "Best practices for structuring large-scale React applications with performance in mind.",
    image: blogImage,
    category: "Tutorial",
    date: "Jan 15, 2025",
    readTime: "8 min read",
  };

  return (
    <div className="p-8 max-w-sm">
      <BlogCard post={mockPost} />
    </div>
  );
}
