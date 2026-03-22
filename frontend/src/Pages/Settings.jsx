import React from "react"
import { Calendar, Home, Inbox, Search, Settings as SettingsIcon, Menu } from "lucide-react"
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
  useSidebar,
} from "@/components/ui/sidebar"
import { Button } from "@/components/ui/button"

const menuItems = [
  {
    title: "Home",
    url: "#",
    icon: Home,
  },
  {
    title: "Inbox",
    url: "#",
    icon: Inbox,
    children: [
      { title: "Important", url: "#" },
      { title: "Starred", url: "#" },
    ],
  },
  {
    title: "Calendar",
    url: "#",
    icon: Calendar,
  },
  {
    title: "Search",
    url: "#",
    icon: Search,
  },
  // {
  //   title: "Settings",
  //   url: "#",
  //   icon: SettingsIcon,
  //   children: [
  //     { title: "Profile", url: "#" },
  //     { title: "Billing", url: "#" },
  //     { title: "Security", url: "#" },
  //   ],
  // },
]

// Toggle button for sidebar collapse
const SidebarToggle = () => {
  const { toggle } = useSidebar()
  return (
    <Button 
      variant="ghost" 
      size="icon" 
      onClick={toggle} 
      className="m-2"
    >
      <Menu className="h-5 w-5" />
    </Button>
  )
}

const Settings = () => {
  return (
    <SidebarProvider>
      <div className="flex">
        <Sidebar>
          <SidebarContent>
            <SidebarToggle />
            <SidebarGroup>
              <SidebarGroupLabel>Application</SidebarGroupLabel>
              <SidebarGroupContent>
                <SidebarMenu>
                  {menuItems.map((item) => (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <a href={item.url} className="flex items-center gap-2">
                          <item.icon size={18} />
                          <span>{item.title}</span>
                        </a>
                      </SidebarMenuButton>

                      {item.children && (
                        <SidebarMenuSub>
                          {item.children.map((child) => (
                            <SidebarMenuSubItem key={child.title}>
                              <SidebarMenuSubButton asChild>
                                <a href={child.url}>{child.title}</a>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      )}
                    </SidebarMenuItem>
                  ))}
                </SidebarMenu>
              </SidebarGroupContent>
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>

        {/* Main content area */}
        <main className="flex-1 p-6">
          <h1 className="text-xl font-bold mb-4">Settings Page</h1>
          <p>Put your settings content here.</p>
        </main>
      </div>
    </SidebarProvider>
  )
}

export default Settings
