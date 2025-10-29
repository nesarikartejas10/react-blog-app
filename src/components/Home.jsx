import { useState } from "react";
import { blogPosts } from "../utils/data";
import BlogList from "./BlogList";

const Home = () => {
  const [blogs, setBlogs] = useState(blogPosts);
  return (
    <div className="home">
      <BlogList blogs={blogs} />
    </div>
  );
};

export default Home;
