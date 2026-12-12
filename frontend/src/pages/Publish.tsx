import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { Appbar } from "../components/Appbar";
import { BACKEND_URL } from "../config";

export const Publish = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  async function handlePublish() {
    const response = await axios.post(
      `${BACKEND_URL}/api/v1/blog`,
      {
        title,
        content: description,
      },
      {
        headers: {
          Authorization: localStorage.getItem("token") || "",
        },
      }
    );
    navigate(`/blog/${response.data.id}`);
  }

  return (
    <div>
      <Appbar />
      <div className="flex justify-center w-full pt-8 px-4">
        <div className="max-w-screen-lg w-full">
          <input
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-xl font-semibold rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-3"
            placeholder="Title"
          />
          <textarea
            onChange={(e) => setDescription(e.target.value)}
            rows={10}
            className="mt-4 w-full bg-gray-50 border border-gray-300 text-gray-900 text-base rounded-lg focus:ring-blue-500 focus:border-blue-500 block p-3"
            placeholder="Tell your story..."
          />
          <button
            onClick={handlePublish}
            type="submit"
            className="mt-4 inline-flex items-center px-5 py-2.5 text-sm font-medium text-white bg-green-700 rounded-lg hover:bg-green-800 cursor-pointer"
          >
            Publish post
          </button>
        </div>
      </div>
    </div>
  );
};
