const BlogList = ({ blogs }) => {
  return blogs.length === 0 ? (
    <p>No blogs available at the moment.</p>
  ) : (
    <div className="blog-list">
      <h2>All Blogs!</h2>
      {blogs.map((blog) => (
        <div className="blog-preview" key={blog.id}>
          <h2>{blog.title}</h2>
          <p>Written By {blog.author}</p>
        </div>
      ))}
    </div>
  );
};

export default BlogList;
