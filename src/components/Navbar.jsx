import { ThemeToggle } from "./ThemeToggle";

export const Navbar = () => {
  return (
    <header className="page-bar">
      <div className="ml-auto flex items-center">
        <ThemeToggle />
      </div>
    </header>
  );
};
