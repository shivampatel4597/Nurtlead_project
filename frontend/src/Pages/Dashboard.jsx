import React, { useEffect, useMemo, lazy, Suspense } from "react";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import { Users, FileText, Send, Building2, UserCheck, Tickets, Plus } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { fetchUser } from "../redux/features/authSlice";

import { isBefore } from "date-fns";
import SuperadminDash_Compo from "../components/SuperadminDash_Compo";



// Always needed → keep normal import
import Primarydashboard from "../components/Primarydashboard";

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // user info
  const userInfo = useSelector((state) => state.auth.user);

  const role = userInfo?.role.toLowerCase();








 


  return (
    <div>
 
{userInfo.role.toLowerCase() === "superadmin" ? (
      
        <SuperadminDash_Compo  role={role} userInfo={userInfo}/>
     
) : (   

      <Primarydashboard/>


  )}
</div>
)}

export default Dashboard;
