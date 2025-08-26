import { Home, Users,UserPlus,Handshake, Tickets, Settings, ListChecks, CalendarCheckIcon , MailOpen, Cable} from "lucide-react";
export const menuItems ={

  superadmin: [
      { name: "Dashboard", path:"/dashboard",  icon: Home, },
     
      { name: "Companies",path:"/registered_companies", icon: Handshake},
      //  { name: "Task Management", icon: ListChecks, children:[{name:"Create Task", path:"/create_task"}, {name:"Alloted Task", path:"/alloted_task"}]},
       
       {name:"Tickets", path:"/tickets", icon: Tickets},
       { name: "Settings",path:"/settings", icon: Settings, children : [{name:"FAQ's", path:"/faq"}, ] }
  
    ],

    

  admin:[
    { name: "Dashboard", path:"/dashboard",  icon: Home},
   
    { name: "Lead Manage", icon: Users,  children : [{name:"Leads", path:"/leads"},{name:"Customers", path:"/customers"}, {name:"Submissions", path:"/submission"}]},

   
    { name: "User Manage",  icon: UserPlus,  children : [ {name:"Manage User", path:"/manage_user"}]},
    { name: "Task Manage", icon: ListChecks, children:[{name:"Create Task", path:"/create_task"}, ]},
      {name:"Calendar", path:"/calendar", icon: CalendarCheckIcon},
        {name:"Email", path:"/email", icon: MailOpen},
        { name: "Connectivity",path:"/connectivity", icon: Cable, children : [{name:"Email SMTP", path:"/smtp_setup"},{name:"Webhook", path:"/webhook_setup"}] },
    { name: "Settings",path:"/settings", icon: Settings, children : [{name:"Support", path:"/support"},{name:"FAQ's", path:"/faq"}, {name:"set", path:"/set"}] }
    

  ],

  
  manager:[
    { name: "Dashboard", path:"/dashboard",  icon: Home, },
   
    { name: "Lead Manage", icon: Users,  children : [{name:"Leads", path:"/leads"},{name:"Customers", path:"/customers"}, {name:"Submissions", path:"/submission"}]},

   
  
      { name: "Task Manage", icon: ListChecks, children:[{name:"Create Task", path:"/create_task"}, {name:"Alloted Task", path:"alloted_task"}]},
      {name:"Calendar", path:"/calendar", icon: CalendarCheckIcon},
  { name: "Settings",path:"/settings", icon: Settings, children : [,{name:"FAQ's", path:"/faq"}] }
    

  ],

  employee:[
    { name: "Dashboard", path:"/dashboard",  icon: Home, },
      { name: "Lead Manage", icon: Users,  children : [{name:"Leads", path:"/leads"},{name:"Customers", path:"/customers"}, {name:"Submissions", path:"/submission"}]},
   { name: "Task Manage", icon: ListChecks, children:[{name:"Create Task", path:"/create_task"}, {name:"Alloted Task", path:"alloted_task"}]},
      {name:"Calendar", path:"/calendar", icon: CalendarCheckIcon},
  { name: "Settings",path:"/settings", icon: Settings, children : [{name:"FAQ's", path:"/faq"}] }
  ]

}



