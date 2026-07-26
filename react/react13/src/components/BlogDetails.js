import React from "react";

function BlogDetails() {
  const blogs = [
    {
      id: 1,
      title: "Understanding React",
      author: "John",
    },
    {
      id: 2,
      title: "Learning Spring Boot",
      author: "David",
    },
  ];

  return (
    <div>
      <h2>Blog Details</h2>

      <ul>
        {blogs.map((blog) => (
          <li key={blog.id}>
            {blog.title} - {blog.author}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BlogDetails;