import { Link } from "react-router-dom";
import { Avatar } from "./Appbar";

interface BlogCardProps {
  id: string;
  authorName: string;
  title: string;
  content: string;
  publishedDate: string;
}

export const BlogCard = ({
  id,
  authorName,
  title,
  content,
  publishedDate,
}: BlogCardProps) => {
  return (
    <Link to={`/blog/${id}`}>
      <div className="p-4 border-b border-slate-200 pb-6 w-screen max-w-screen-md cursor-pointer hover:bg-slate-50/60 transition">
        <div className="flex items-center">
          <Avatar name={authorName} />
          <div className="font-normal pl-2 text-sm">{authorName}</div>
          <div className="pl-2 text-slate-400 text-xs">•</div>
          <div className="pl-2 font-light text-slate-500 text-sm">
            {publishedDate}
          </div>
        </div>
        <div className="text-xl font-bold pt-2">{title}</div>
        <div className="text-md font-normal text-slate-700 pt-1">
          {content.length > 140 ? `${content.slice(0, 140)}...` : content}
        </div>
        <div className="text-slate-500 text-xs font-light pt-4">
          {`${Math.max(1, Math.ceil(content.length / 200))} min read`}
        </div>
      </div>
    </Link>
  );
};
