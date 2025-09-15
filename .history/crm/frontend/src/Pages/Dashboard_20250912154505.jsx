import React, { useEffect, useMemo, lazy, Suspense } from "react";
import { useDispatch, useSelector, shallowEqual } from "react-redux";
import { Users, FileText, Send, Building2, UserCheck, Tickets ,Plus} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { admin_dashboard } from "../redux/features/Admin_das_slice";
import { superadmin_dashboard } from "../redux/features/superadmin_slice";
import { isBefore } from "date-fns";

// import { FileText, Send, Plus } from "lucide-react";

// Always needed → keep normal import
import AdminDash_Compo from "../components/AdminDash_Compo";

// Lazy load Superadmin components
const SuperadminDash_Compo = lazy(() => import("../components/SuperadminDash_Compo"));
const RecentCompanies = lazy(() => import("../components/Superadmin/RecentCompanies"));
const SubscriptionPlanDistribution = lazy(() =>
  import("../components/Superadmin/SubscriptionPlanDistribution")
);
const CompanyStatus = lazy(() => import("../components/Superadmin/CompanyStatus"));

const Dashboard = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // user info
  const user_info = useSelector((state) => state.auth.user);

  // admin dashboard state
  const { loading, customers, leads, submissions, tasks, allotedTask } =
    useSelector((state) => state.adminDashboard || {}, shallowEqual);

  // superadmin dashboard state
  const { loadingg, totalLeads, totalTickets, totalCompanies } =
    useSelector((state) => state.superadminDashboard || {}, shallowEqual);

  const isValidRole = ["admin", "manager", "employee"].includes(user_info?.role);
  const role = user_info?.role;

  // Memoize to avoid unnecessary renders
  const memoizedCompanies = useMemo(() => totalCompanies, [totalCompanies]);

  // Active companies
  const totalActive_companies = useMemo(
    () =>
      totalCompanies?.filter((c) => c.company.status.toLowerCase() === "active"),
    [totalCompanies]
  );

  const totalResolvedTickets = useMemo(
    () =>
      totalTickets?.filter((t) => t.status.toLowerCase() === "resolved").length,
    [totalTickets]
  );

  // Only run effect when role changes
  useEffect(() => {
    if (!role) return;
    if (isValidRole) {
      dispatch(admin_dashboard());
    } else if (role === "superadmin") {
      dispatch(superadmin_dashboard());
    }
  }, [role, dispatch]);

  // Loader spinner
  if (loading || loadingg) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <span className="loader"></span>
      </div>
    );
  }

  // Admin stats
  const stats = [
    {
      title: "Total Leads",
      value: leads?.length || 0,
      bg: "bg-[#5492F7]",
      borderColor: "border-blue-500",
      icon: <Send size={68} color="white" />,
      roles: ["admin", "manager", "employee"],
    },
    {
      title: "Total Customers",
      value: customers?.length || 0,
      bg: "bg-green-500",
      borderColor: "border-green-500",
      icon: <Users size={68} color="white" />,
      roles: ["admin", "manager", "employee"],
    },
    {
      title: "Total Submissions",
      value: submissions?.length || 0,
      bg: "bg-purple-500",
      borderColor: "border-purple-700",
      icon: <FileText size={68} color="white" />,
      roles: ["admin", "manager", "employee"],
    },
    {
      title: "Assigned Task",
      value: tasks?.length || 0,
      bg: "bg-yellow-500",
      borderColor: "border-yellow-500",
      icon: <FileText size={68} color="white" />,
      roles: ["admin", "manager"],
    },
    {
      title: "Allotted Tasks",
      value: allotedTask?.length || 0,
      bg: "bg-red-700",
      borderColor: "border-red-700",
      icon: <FileText size={68} color="white" />,
      roles: ["manager", "employee"],
      details: {
        highPriority:
          allotedTask?.filter((task) => task.priority === "high").length,
        overdue: allotedTask?.filter((task) =>
          isBefore(new Date(task.dueDate), new Date())
        ).length,
      },
    },
  ];

  // Superadmin stats
  const superAdminStats = [
    {
      title: "Registered Companies",
      value: totalCompanies?.length || 0,
      bg: "bg-blue-400",
      borderColor: "border-blue-500",
      icon: <Building2 size={68} color="white" />,
    },
    {
      title: "Active Companies",
      value: totalActive_companies?.length || 0,
      bg: "bg-green-500",
      borderColor: "border-green-500",
      icon: <Users size={68} color="white" />,
    },
    {
      title: "Total Leads",
      value: totalLeads?.length || 0,
      bg: "bg-purple-500",
      borderColor: "border-purple-700",
      icon: <UserCheck size={68} color="white" />,
    },
    {
      title: "Support Tickets",
      value: totalTickets?.length || 0,
      totalResolvedTickets,
      bg: "bg-yellow-500",
      borderColor: "border-yellow-500",
      icon: <Tickets size={68} color="white" />,
    },
  ];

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

       {!isValidRole ? (      <div className="flex items-center justify-center gap-3 mb-5">
    

      {/* Send Announcement Button */}
      <button  onClick={()=> navigate('/announcements')} className="cursor-pointer flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-xl hover:bg-gray-100 transition">
        <Send className="w-5 h-5 text-gray-700" />
        <span className="text-gray-800 font-medium text-base">Announcement</span>
      </button>

      {/* Add Company Button */}
      <button onClick={()=>navigate('/registered_companies')} className="cursor-pointer flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-medium transition">
        <Plus className="w-5 h-5" />
        <span>Add Company</span>
      </button>


    </div>):null}    

      <hr className="border-t border-gray-700" />

      {isValidRole ? (
        <AdminDash_Compo
          stats={stats}
          customers={customers}
          leads={leads}
          submissions={submissions}
          tasks={tasks}
          allotedTask={allotedTask}
          role={role}
        />
      ) : (
        <Suspense fallback={<div className="flex justify-center p-6">Loading Superadmin Dashboard...</div>}>
          <SuperadminDash_Compo superAdminStats={superAdminStats} />

          <div className="border-1 grid grid-cols-1 lg:grid-cols-2 gap-4 mt-6">
            <RecentCompanies totalCompanies={memoizedCompanies} />
            <CompanyStatus totalCompanies={memoizedCompanies} />
          </div>

          <SubscriptionPlanDistribution />
        </Suspense>
      )}
    </div>
  );
};

export default Dashboard;
