
import { Outlet } from "react-router";
import Header from "../components/Header";

const MainLayout = () => {
  return (
    <div className="flex flex-col bg-gray-50 min-h-screen">
      <Header />

      <main className="flex-1 mx-auto px-6 py-8 w-full max-w-6xl">
        <Outlet />
      </main>

      <footer className="bg-white py-6 border-t text-gray-500 text-center">
        © 2026 MyShop. All rights reserved.
      </footer>
    </div>
  );
};

export default MainLayout;
