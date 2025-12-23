import React, { useEffect, useMemo, lazy, Suspense } from "react";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import { Users, FileText, Send, Building2, UserCheck, Tickets, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { fetchUser } from "../redux/features/authSlice";

import { isBefore } from "date-fns";
import SuperadminDash_Compo from "../components/SuperadminDash_Compo";



// Always needed → keep normal import
import AdminDash_Compo from "../components/AdminDash_Compo";

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // user info
  const userInfo = useSelector((state) => state.auth.user);
  console.log(userInfo)
  const role = userInfo?.role.toLowerCase();








 


  return (
    <div>
 
{userInfo.role.toLowerCase() === "superadmin" ? (
      
        <SuperadminDash_Compo  role={role} userInfo={userInfo}/>
     
) : (   

      <AdminDash_Compo
      role={role}
       userInfo={userInfo}
      />


  )}
</div>
)}

export default Dashboard;
