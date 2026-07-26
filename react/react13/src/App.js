import React, { useState } from "react";
import "./App.css";

import BookDetails from "./components/BookDetails";
import BlogDetails from "./components/BlogDetails";
import CourseDetails from "./components/CourseDetails";

function App() {
  const [view, setView] = useState("books");

  return (
    <div style={{ padding: "20px" }}>
      <h1>Blogger App</h1>

      <button onClick={() => setView("books")}>
        Book Details
      </button>

      &nbsp;

      <button onClick={() => setView("blogs")}>
        Blog Details
      </button>

      &nbsp;

      <button onClick={() => setView("courses")}>
        Course Details
      </button>

      <hr />

      {view === "books" && <BookDetails />}

      {view === "blogs" && <BlogDetails />}

      {view === "courses" && <CourseDetails />}
    </div>
  );
}

export default App;