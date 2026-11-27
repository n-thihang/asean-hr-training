import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

const ThemeToggle = () => {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className='flex items-center'>
      <button
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        className='p-2 bg-gray-200 dark:bg-gray-800'
      >
        Toggle
      </button>
      {theme === "light" ? "light" : "dark"}
    </div>
  );
};

export default ThemeToggle;
