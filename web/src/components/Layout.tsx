import { Outlet } from "react-router";

// Shared shell for every page. The navbar and footer slot in here next (F1 step 2).
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  );
}
