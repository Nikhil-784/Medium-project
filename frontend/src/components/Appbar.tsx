import { Link } from "react-router-dom";

export const Appbar = () => {
  return (
    <div className="border-b border-slate-200 flex justify-between px-10 py-4 items-center">
      <Link to="/blogs" className="text-xl font-bold tracking-tight cursor-pointer">
        Medium
      </Link>
      <div className="flex items-center gap-4">
        <Link to="/publish">
          <button
            type="button"
            className="text-white bg-green-700 hover:bg-green-800 font-medium rounded-full text-sm px-5 py-2 cursor-pointer"
          >
            New
          </button>
        </Link>
        <Avatar size="big" name="Nikhil" />
      </div>
    </div>
  );
};

export function Avatar({
  name,
  size = "small",
}: {
  name: string;
  size?: "small" | "big";
}) {
  return (
    <div
      className={`relative inline-flex items-center justify-center overflow-hidden bg-gray-600 rounded-full ${
        size === "small" ? "w-6 h-6" : "w-10 h-10"
      }`}
    >
      <span
        className={`${
          size === "small" ? "text-xs" : "text-md"
        } font-medium text-white`}
      >
        {name[0]?.toUpperCase() || "A"}
      </span>
    </div>
  );
}
