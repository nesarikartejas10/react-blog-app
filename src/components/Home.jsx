import { useEffect, useState } from "react";

import BlogList from "./BlogList";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [isPending, setIsPending] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("http://localhost:8000/blogs");
        if (!response.ok)
          throw Error("Could not fetch data from that resource!!!");
        const data = await response.json();
        setBlogs(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setIsPending(false);
      }
    };

    setTimeout(() => {
      fetchData();
    }, 1000);
  }, []);

  return (
    <div className="home">
      {error && <p>{error}</p>}
      {isPending ? <div>Loading Blogs...</div> : <BlogList blogs={blogs} />}
    </div>
  );
};

export default Home;
