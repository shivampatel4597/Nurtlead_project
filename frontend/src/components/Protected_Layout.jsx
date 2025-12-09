import React, { useEffect, useState } from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { X } from 'lucide-react';
import Sidebar from './Sidebar';
import Dashboard_header from './Dashboard_header';
import { fetchUser } from '../redux/features/authSlice';
import { receiveAnnouncement } from '../redux/features/AnnouncementSlice';

const Protected_Layout = () => {
  const user_info = useSelector(state => state.auth.user);
  const [isOpen, setIsOpen] = useState(true);
  const [showAnnouncement, setShowAnnouncement] = useState(true)
  const announcements = useSelector((state) => state.announcement.announcements);
  // console.log("Protected Layout ",announcements)

  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);
  // console.log(user, loading)


  // useEffect(() => {
  //   if (user) {
  //     dispatch(receiveAnnouncement());
  //   }
  // }, [user, dispatch]);

  useEffect(()=>{
    dispatch(fetchUser())
  },[])


  // if (!user_info) {
  //   return (
  //    <div className="flex items-center justify-center min-h-screen">
  //       <span className="leads_loader"></span>
  //     </div>
  //   );
  // }

  // 🧠 Don’t redirect until we’re sure loading finished AND user is confirmed null
  if (!user) {
    return <Navigate to="/signin" replace />;
  }


  return (
    <div className="h-screen w-full flex flex-col overflow-hidden">

      {/* ====== ANNOUNCEMENT AT TOP ====== */}

      {user_info.role !== "superadmin" && showAnnouncement && announcements && announcements.map((item, index) =>

        <div key={item._id} className="bg-black text-white text-center py-2 px-4 relative">
          <span className="font-medium">
            {item.description}
          </span>
          <button
            onClick={() => setShowAnnouncement(false)}
            className="absolute right-4 top-2 text-white hover:text-gray-200 cursor-pointer"
          >
            <X />
          </button>
        </div>
      )}



      {/* ====== MAIN LAYOUT BELOW BANNER ====== */}
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar isOpen={isOpen} setIsOpen={setIsOpen} />

        {/* Main Section */}
        <div className="flex-1 flex flex-col bg-[#F5F6FA] overflow-hidden">
          {/* Fixed Header */}
          <Dashboard_header isOpen={isOpen} setIsOpen={setIsOpen} />

          {/* Scrollable content */}
          <main className="flex-1 overflow-y-auto px-[2vw]">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
};

export default Protected_Layout;
