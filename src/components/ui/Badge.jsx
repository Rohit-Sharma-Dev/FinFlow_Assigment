const colorMap = {
  green:
    "bg-emerald-100 text-emerald-800 border-emerald-200 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-800",
  red: "bg-rose-100 text-rose-800 border-rose-200 dark:bg-rose-900/40 dark:text-rose-300 dark:border-rose-800",
};

const Badge = ({ color = "green", children }) => {
  return (
    <span className={`inline-flex rounded-full border px-2 py-1 text-xs font-semibold ${colorMap[color]}`}>
      {children}
    </span>
  );
};

export default Badge;
