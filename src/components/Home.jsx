import { useState } from "react";
import { blogPosts } from "../utils/data";

const Home = () => {
  const [blogs, setBlogs] = useState(blogPosts);
  return (
    <div className="home">
      {blogs.map((blog) => {
        return (
          <div className="blog-preview" key={blog.id}>
            <h2>{blog.title}</h2>
            <p>Written By {blog.author}</p>
          </div>
        );
      })}
    </div>
  );
};

export default Home;
