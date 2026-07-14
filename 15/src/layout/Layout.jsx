import { Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";
import Footer from "./Footer";

export default function Layout() {
  return (
    <div>
    <div className="min-h-screen bg-[#F4F1EC] flex">
      <Sidebar />
      <div className="flex-1 p-10">
        <Outlet />
      </div>
    </div>
    <Footer />
    </div>
  );
}
