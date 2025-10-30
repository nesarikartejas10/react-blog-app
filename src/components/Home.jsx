import { useEffect, useState } from "react";

import BlogList from "./BlogList";
import useFetch from "../custom_hook/useFetch";

const Home = () => {
  const { data, isPending, error } = useFetch("http://localhost:8000/blogs");

  return (
    <div className="home">
      {error && <p>{error}</p>}
      {isPending ? <div>Loading Blogs...</div> : <BlogList blogs={data} />}
    </div>
  );
};

export default Home;
