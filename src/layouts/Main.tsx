import { Outlet } from "react-router"
import Nav from "@/components/Nav";

export function Layout() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans pb-20 relative">
        <Nav />
        <Outlet />
    </div>
  )
}