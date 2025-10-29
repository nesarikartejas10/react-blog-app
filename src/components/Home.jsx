import { useState } from "react";
import { blogPosts } from "../utils/data";
import BlogList from "./BlogList";

const Home = () => {
  const [blogs, setBlogs] = useState(blogPosts);

  const handleDeleteBlog = (id) => {
    const filteredBlog = blogs.filter((blog) => blog.id !== id);
    setBlogs(filteredBlog);
  };
  return (
    <div className="home">
      <BlogList
        blogs={blogs}
        title="All Blogs!"
        handleDeleteBlog={handleDeleteBlog}
      />
    </div>
  );
};

export default Home;
