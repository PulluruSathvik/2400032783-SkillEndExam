import React, { useState, useRef } from "react";

export default function Feedback() {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [comments, setComments] = useState("");
  const [file, setFile] = useState(null);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const fileInputRef = useRef(null);

  const MAX_FILE_SIZE = 5 * 1024 * 1024;
  const ALLOWED_TYPES = ["image/png", "image/jpeg", "application/pdf", "text/plain"];

  function validate() {
    const e = {};
    if (!name.trim()) e.name = "Name is required.";
    if (!course) e.course = "Please select a course.";
    if (!comments.trim()) e.comments = "Please enter comments.";

    if (file) {
      if (file.size > MAX_FILE_SIZE)
        e.file = "File must be smaller than 5MB.";
      if (!ALLOWED_TYPES.includes(file.type))
        e.file = "Allowed: PNG, JPG, PDF, TXT.";
    }

    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleFileChange(e) {
    setFile(e.target.files[0]);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSuccessMessage("");

    if (!validate()) return;

    setIsSubmitting(true);

    await new Promise((r) => setTimeout(r, 700));

    setSuccessMessage("🎉 Feedback submitted successfully!");

    setName("");
    setCourse("");
    setComments("");
    setFile(null);

    if (fileInputRef.current) fileInputRef.current.value = null;

    setIsSubmitting(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-lg bg-white shadow-xl rounded-2xl p-6">

        <h2 className="text-2xl font-bold mb-4">Course Feedback</h2>

        {successMessage && (
          <div className="mb-4 p-3 bg-green-100 text-green-800 rounded-md">
            {successMessage}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block mb-1 font-medium">Name</label>
            <input
              type="text"
              className="w-full border rounded-md p-2"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            {errors.name && <p className="text-red-600 text-sm">{errors.name}</p>}
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium">Course</label>
            <select
              className="w-full border rounded-md p-2"
              value={course}
              onChange={(e) => setCourse(e.target.value)}
            >
              <option value="">-- select a course --</option>
              <option value="react">React Basics</option>
              <option value="node">Node.js Fundamentals</option>
              <option value="python">Python for Data</option>
              <option value="design">UI/UX Design</option>
            </select>
            {errors.course && <p className="text-red-600 text-sm">{errors.course}</p>}
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium">Comments</label>
            <textarea
              className="w-full border rounded-md p-2"
              rows={4}
              value={comments}
              onChange={(e) => setComments(e.target.value)}
            ></textarea>
            {errors.comments && <p className="text-red-600 text-sm">{errors.comments}</p>}
          </div>

          <div className="mb-4">
            <label className="block mb-1 font-medium">Upload File (optional)</label>
            <input type="file" ref={fileInputRef} onChange={handleFileChange} />
            {errors.file && <p className="text-red-600 text-sm">{errors.file}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Submitting..." : "Submit Feedback"}
          </button>
        </form>
      </div>
    </div>
  );
}
