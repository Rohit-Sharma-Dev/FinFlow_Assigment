import { useEffect, useState } from "react";
import { useFinanceStore } from "../../store/useFinanceStore";

const THEME_KEY = "finance-dashboard-theme";

const Navbar = () => {
  const role = useFinanceStore((state) => state.role);
  const setRole = useFinanceStore((state) => state.setRole);
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const savedTheme = localStorage.getItem(THEME_KEY);
    const shouldUseDark = savedTheme === "dark";
    setDarkMode(shouldUseDark);
    document.documentElement.classList.toggle("dark", shouldUseDark);
  }, []);

  const toggleDarkMode = () => {
    const nextValue = !darkMode;
    setDarkMode(nextValue);
    document.documentElement.classList.toggle("dark", nextValue);
    localStorage.setItem(THEME_KEY, nextValue ? "dark" : "light");
  };

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/90 px-4 py-3 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90 md:px-6">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-lg bg-emerald-500 text-lg font-bold text-white grid place-items-center">
          {/* // Clean text logo with an accent color — works great */}
          <span className="text-white font-bold text-sm">F</span>
          </div>
          <div>
            <p className="text-sm text-slate-500 dark:text-slate-400">Personal Finance</p>
            <h1 className="text-base font-semibold text-slate-900 dark:text-slate-100">Finance Dashboard</h1>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-3">
          <button
            type="button"
            onClick={toggleDarkMode}
            className="rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 transition hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {darkMode ? "Light" : "Dark"}
          </button>

          <select
            value={role}
            onChange={(event) => setRole(event.target.value)}
            className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 outline-none ring-emerald-300 transition focus:ring-2 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
