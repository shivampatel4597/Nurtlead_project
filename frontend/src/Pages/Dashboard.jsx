import React, { useEffect, useMemo, lazy, Suspense } from "react";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import { Users, FileText, Send, Building2, UserCheck, Tickets, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { fetchUser } from "../redux/features/authSlice";
import { superadmin_dashboard } from "../redux/features/superadmin_slice";
import { isBefore } from "date-fns";



// Always needed → keep normal import
import AdminDash_Compo from "../components/AdminDash_Compo";

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // user info
  const user_info = useSelector((state) => state.auth.user);
  const role = user_info?.role.toLowerCase();


  // useEffect(() => {
  //   dispatch(fetchUser());
  // }, []);





 


  return (
    <div>
      <div className="flex items-start justify-between gap-3 py-8 text-white rounded-md">
        <h1 className="text-2xl lg:text-4xl inline font-['Playfair_Display'] text-black mb-3">
          WELCOME BACK - <span className="text-gray-600 ">{user_info?.name}</span>
        </h1>




        <div className="px-6 py-2 bg-red-600 text-md text-white rounded-full tracking-wider ">
          {user_info?.role?.toUpperCase()}
        </div>

      </div>



      <hr className="border-t border-gray-700" />


      <AdminDash_Compo
       role={role}
      />

    </div>
  );
};

export default Dashboard;
