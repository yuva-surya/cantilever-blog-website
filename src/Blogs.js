import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ for routing

function Blogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate(); // ✅ hook for navigation

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Fetch all blogs
  const fetchBlogs = async () => {
    try {
      const res = await fetch("http://localhost:5000/blogs");
      if (!res.ok) throw new Error("Failed to fetch blogs");
      const data = await res.json();
      setBlogs(data);
      setLoading(false);
    } catch (err) {
      console.error("❌ Error fetching blogs:", err);
      setLoading(false);
    }
  };

  // Add new blog
  const handleAdd = async () => {
    const title = window.prompt("Enter blog title:");
    const description = window.prompt("Enter blog description:");

    if (!title || !description) return;

    try {
      const res = await fetch("http://localhost:5000/blogs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });
      if (res.ok) {
        alert("Blog added successfully!");
        fetchBlogs(); // refresh blogs
      } else {
        alert("Failed to add blog.");
      }
    } catch (err) {
      console.error("❌ Error adding blog:", err);
    }
  };

  // Edit blog
  const handleEdit = async (blog) => {
    const newTitle = window.prompt("Enter new title:", blog.title);
    const newDescription = window.prompt("Enter new description:", blog.description);

    if (!newTitle || !newDescription) return;

    try {
      const res = await fetch(`http://localhost:5000/blogs/${blog._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newTitle, description: newDescription }),
      });
      if (res.ok) {
        alert("Blog updated successfully!");
        fetchBlogs();
      } else {
        alert("Failed to update blog.");
      }
    } catch (err) {
      console.error("❌ Error updating blog:", err);
    }
  };

  // Delete blog
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this blog?")) return;

    try {
      const res = await fetch(`http://localhost:5000/blogs/${id}`, { method: "DELETE" });
      if (res.ok) {
        alert("Blog deleted successfully!");
        fetchBlogs();
      } else {
        alert("Failed to delete blog.");
      }
    } catch (err) {
      console.error("❌ Error deleting blog:", err);
    }
  };

  // Logout
  const handleLogout = () => {
    // Optional: clear any stored auth tokens
    localStorage.removeItem("token"); 
    navigate("/login"); // ✅ redirect to login page
  };

  if (loading) {
    return <div className="p-6 text-lg text-gray-600">Loading blogs...</div>;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-blue-600 flex items-center gap-2">
          📖 Blog List
        </h2>
        <div className="flex gap-2">
          <button
            onClick={handleAdd}
            className="px-4 py-2 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
          >
            + Add Blog
          </button>
          <button
            onClick={handleLogout}
            className="px-4 py-2 bg-gray-500 text-white rounded-lg shadow hover:bg-gray-600 transition"
          >
            Logout
          </button>
        </div>
      </div>

      {blogs.length === 0 ? (
        <p className="text-gray-500 text-center">No blogs found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {blogs.map((blog) => (
            <div
              key={blog._id}
              className="bg-white shadow-lg rounded-2xl p-6 border hover:shadow-xl transition-all flex flex-col justify-between"
            >
              <div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{blog.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{blog.description}</p>
              </div>
              <div className="flex justify-between mt-4">
                <button
                  onClick={() => handleEdit(blog)}
                  className="px-4 py-2 bg-yellow-400 text-white rounded-lg shadow hover:bg-yellow-500 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(blog._id)}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg shadow hover:bg-red-600 transition"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Blogs;
