import { Home, Users,UserPlus, ShoppingCart, BarChart2, Settings, ListChecks, CalendarCheckIcon } from "lucide-react";
export const menuItems = [
    { name: "Dashboard", path:"/dashboard",  icon: Home, },
   
    { name: "Lead Mangement", icon: Users,  children : [{name:"Leads", path:"/leads"},{name:"Customers", path:"/customers"}, {name:"Submissions", path:"/submission"}]},

   
    { name: "User Management",  icon: UserPlus,  children : [ {name:"Manage User", path:"/manage_user"}, {name:"Roles & Permissions", path:"/roles_permission"}]},
      { name: "Task", path:"/task", icon: ListChecks },
      {name:"Calendar", path:"/calendar", icon: CalendarCheckIcon},
    { name: "Settings",path:"/dashboard/settings", icon: Settings },
    

  ];