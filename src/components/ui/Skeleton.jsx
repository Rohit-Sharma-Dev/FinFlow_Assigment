const Skeleton = ({ className = "" }) => {
  return <div className={`animate-pulse rounded-md bg-slate-200 dark:bg-slate-700 ${className}`} />;
};

export const CardSkeleton = () => <Skeleton className="h-24 w-full" />;

export const TableRowSkeleton = () => (
  <tr className="border-b border-slate-200 dark:border-slate-800">
    <td className="px-3 py-4"><Skeleton className="h-4 w-20" /></td>
    <td className="px-3 py-4"><Skeleton className="h-4 w-32" /></td>
    <td className="px-3 py-4"><Skeleton className="h-4 w-24" /></td>
    <td className="px-3 py-4"><Skeleton className="h-6 w-16" /></td>
    <td className="px-3 py-4"><Skeleton className="h-4 w-20" /></td>
  </tr>
);

export default Skeleton;
