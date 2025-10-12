import { BlogCard, type BlogPost } from "./BlogCard";
import { BookOpen } from "lucide-react";
import blogImage1 from "@assets/stock_images/coding_programming_d_f97cbd0a.jpg";
import blogImage2 from "@assets/stock_images/coding_programming_d_8965a0ef.jpg";
import blogImage3 from "@assets/stock_images/coding_programming_d_3e3163bd.jpg";

//todo: remove mock functionality - replace with real blog posts
const mockBlogPosts: BlogPost[] = [
  {
    id: "1",
    title: "Building Scalable React Applications",
    excerpt: "Best practices for structuring large-scale React applications with performance in mind.",
    image: blogImage1,
    category: "Tutorial",
    date: "Jan 15, 2025",
    readTime: "8 min read",
  },
  {
    id: "2",
    title: "The Future of Web Development",
    excerpt: "Exploring emerging trends and technologies shaping the web development landscape.",
    image: blogImage2,
    category: "Opinion",
    date: "Jan 10, 2025",
    readTime: "5 min read",
  },
  {
    id: "3",
    title: "Debugging Complex TypeScript Errors",
    excerpt: "A practical guide to understanding and fixing tricky TypeScript type errors.",
    image: blogImage3,
    category: "Tips",
    date: "Jan 5, 2025",
    readTime: "6 min read",
  },
];

export function Blog() {
  return (
    <section id="blog" className="py-24">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12 animate-fade-up">
          <div className="flex items-center justify-center gap-2 mb-4">
            <BookOpen className="h-8 w-8 text-primary" />
            <h2 className="text-4xl lg:text-5xl font-bold">Dev Journal</h2>
          </div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Thoughts, tutorials, and insights from my development journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 animate-fade-up">
          {mockBlogPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
