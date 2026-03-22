import { Home, Bell, Users, UserPlus, Handshake, ListCheck, Network, Tickets, Settings, ListChecks, CalendarCheckIcon, MailOpen, Cable, List } from "lucide-react";
export const menuItems = {

  superadmin: [
    { name: "Dashboard", path: "/dashboard", icon: Home, },

    { name: "Companies", path: "/registered_companies", icon: Handshake },
    //  { name: "Task Management", icon: ListChecks, children:[{name:"Create Task", path:"/create_task"}, {name:"Alloted Task", path:"/alloted_task"}]},

    { name: "Tickets", path: "/support_ticket", icon: Tickets },
    { name: "Announcements", path: "/announcements", icon: Bell },
    { name: "Settings", path: "/settings", icon: Settings, children: [{ name: "FAQ's", path: "/faq" },] }

  ],



  admin: [
    { name: "Dashboard", icon: Home, children: [{ name: "Primary Dashboard", path: "/dashboard" }, { name: "Workflow Dashboard", path: "/workflow_dashboard" }] },

    { name: "Lead Manage", icon: Users, children: [{ name: "Leads", path: "/leads" }, { name: "Customers", path: "/customers" }, { name: "Submissions", path: "/submission" }] },


    { name: "User Manage", icon: UserPlus, children: [{ name: "Manage User", path: "/manage_user" }] },
    { name: "Task Manage", icon: ListChecks, children: [{ name: "Create Task", path: "/create_task" }, { name: "All Task", path: "/all_task" }, { name: "Completed Task", path: "/completed_task" }] },
    { name: "Workflows", icon: Network, children: [{ name: "Normal Workflow", path: "/workflows" }, { name: "Manual Workflow", path: "/manual_workflow" }] },
    //  {name:"Todo", path:"/manage_todo", icon: ListCheck},
    { name: "Calendar", path: "/calendar", icon: CalendarCheckIcon },

    { name: "Email Campaign", path: "/email_campaign", icon: MailOpen, children: [{ name: "Campaigns", path: "/email_campaign" }, { name: "Templates", path: "/template_designs" }, { name: "Verified Mails", path: "/verified_emails" }, { name: "Verified Domains", path: "/verified_domains" }] },
    // { name: "Connectivity",path:"/connectivity", icon: Cable, children : [{name:"Email SMTP", path:"/smtp_setup"},{name:"Webhook", path:"/webhook_setup"}] },
    { name: "Settings", path: "/settings", icon: Settings, children: [{ name: "Support", path: "/support_ticket" }, { name: "FAQ's", path: "/faq" }] }


  ],


  manager: [
    { name: "Dashboard", icon: Home, children: [{ name: "Primary Dashboard", path: "/dashboard" }, { name: "Workflow Dashboard", path: "/workflow_dashboard" }] },

    { name: "Lead Manage", icon: Users, children: [{ name: "Leads", path: "/leads" }, { name: "Customers", path: "/customers" }, { name: "Submissions", path: "/submission" }] },



    { name: "Task Manage", icon: ListChecks, children: [{ name: "Create Task", path: "/create_task" }, { name: "Alloted Task", path: "alloted_task" }] },
    //  {name:"Todo", path:"/manage_todo", icon: ListCheck},
    { name: "Calendar", path: "/calendar", icon: CalendarCheckIcon },
    { name: "Settings", path: "/settings", icon: Settings, children: [{ name: "Support", path: "/support_ticket" }, { name: "FAQ's", path: "/faq" }] }


  ],

  employee: [
    { name: "Dashboard", icon: Home, children: [{ name: "Primary Dashboard", path: "/dashboard" },{ name: "Workflow Dashboard", path: "/workflow_dashboard" }] },
    { name: "Lead Manage", icon: Users, children: [{ name: "Leads", path: "/leads" }, { name: "Customers", path: "/customers" }, { name: "Submissions", path: "/submission" }] },
    { name: "Task Manage", icon: ListChecks, children: [{ name: "Create Task", path: "/create_task" }, { name: "Alloted Task", path: "alloted_task" }] },
    // {name:"Todo", path:"/manage_todo", icon: ListCheck},
    { name: "Calendar", path: "/calendar", icon: CalendarCheckIcon },
    { name: "Settings", path: "/settings", icon: Settings, children: [{ name: "FAQ's", path: "/faq" }] }
  ]

}



