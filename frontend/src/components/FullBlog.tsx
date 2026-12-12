import type { Blog } from "../hooks";
import { Appbar, Avatar } from "./Appbar";

export const FullBlog = ({ blog }: { blog: Blog }) => {
  return (
    <div>
      <Appbar />
      <div className="flex justify-center">
        <div className="grid grid-cols-12 px-10 w-full max-w-screen-xl pt-12 gap-8">
          <div className="col-span-12 md:col-span-8">
            <div className="text-4xl md:text-5xl font-extrabold leading-tight">
              {blog.title}
            </div>
            <div className="text-slate-500 pt-3 text-sm">
              Posted on December 12, 2026
            </div>
            <div className="pt-6 text-lg leading-relaxed whitespace-pre-line text-slate-800">
              {blog.content}
            </div>
          </div>
          <div className="col-span-12 md:col-span-4">
            <div className="text-slate-600 text-sm font-medium">Author</div>
            <div className="flex w-full pt-4 items-center">
              <div className="pr-4">
                <Avatar size="big" name={blog.author.name || "Anonymous"} />
              </div>
              <div>
                <div className="text-xl font-bold">
                  {blog.author.name || "Anonymous"}
                </div>
                <div className="pt-1 text-slate-500 text-sm">
                  Sharing ideas and stories on Medium.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
