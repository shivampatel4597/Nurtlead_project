import React, { useEffect, useState } from "react"
import { Navigate, Outlet } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { X } from "lucide-react"
import PageNavigation from "./PageNavigation"
import {
  SidebarProvider,
  SidebarInset,
} from "@/components/ui/sidebar"

import AppSidebar from "./SidebarRole_based/ShadcnSidebar"
import Dashboard_header from "./Dashboard_header"
import { fetchUser } from "../redux/features/authSlice"

const Protected_Layout = () => {
  const dispatch = useDispatch()
  const { user } = useSelector((state) => state.auth)
  const announcements = useSelector((state) => state.announcement.announcements)
  const [showAnnouncement, setShowAnnouncement] = useState(true)

  useEffect(() => {
    dispatch(fetchUser())
  }, [dispatch])

  if (!user) {
    return <Navigate to="/signin" replace />
  }

  return (
    <div className="w-full min-h-screen flex flex-col">
      {/* ===== Announcement Banner ===== */}
      {user.role !== "superadmin" &&
        showAnnouncement &&
        announcements?.length > 0 &&
        announcements.map((item) => (
          <div
            key={item._id}
            className="bg-black text-white text-center py-2 px-4 relative z-50"
          >
            <span className="inline-block max-w-4xl">{item.description}</span>
            <button
              onClick={() => setShowAnnouncement(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 hover:bg-white/10 rounded p-1 transition"
              aria-label="Close announcement"
            >
              <X size={20} />
            </button>
          </div>
        ))}

      {/* ===== Main Layout with Sidebar ===== */}
      <SidebarProvider>
        <div className="flex flex-1 overflow-hidden">
          {/* ✅ LEFT SIDEBAR */}
          <AppSidebar />

          {/* ✅ RIGHT CONTENT AREA */}
          <SidebarInset className="flex-1 flex flex-col overflow-hidden">
            {/* Header */}
            <Dashboard_header />

            {/* Main Content with Scroll */}
            <main className="flex-1 overflow-y-auto bg-[#F5F6FA] p-6">
              <PageNavigation/>
              <Outlet />
            </main>
          </SidebarInset>
        </div>
      </SidebarProvider>
    </div>
  )
}

export default Protected_Layout