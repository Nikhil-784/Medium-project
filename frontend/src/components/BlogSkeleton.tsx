export const BlogSkeleton = () => {
  return (
    <div role="status" className="animate-pulse p-4 border-b border-slate-200 pb-6 w-screen max-w-screen-md">
      <div className="flex items-center gap-2 mb-3">
        <div className="h-6 w-6 bg-gray-200 rounded-full" />
        <div className="h-3 bg-gray-200 rounded-full w-28" />
      </div>
      <div className="h-5 bg-gray-200 rounded-full w-3/4 mb-2.5" />
      <div className="h-3 bg-gray-200 rounded-full w-full mb-2" />
      <div className="h-3 bg-gray-200 rounded-full w-5/6 mb-4" />
      <div className="h-2.5 bg-gray-200 rounded-full w-20" />
    </div>
  );
};
