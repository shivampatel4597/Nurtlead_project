"use client"

import { ChevronDown } from "lucide-react"
import { NavLink, useLocation } from "react-router-dom"
import { useEffect, useState } from "react"

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
} from "@/components/ui/sidebar"

export function NavMain({ items }) {
  const location = useLocation()
  const [openItem, setOpenItem] = useState(null)

  // ✅ Auto-open parent if route matches
  useEffect(() => {
    const activeParent = items.find(
      (item) =>
        item.children?.some((c) => location.pathname === c.path) ||
        location.pathname === item.path
    )

    if (activeParent) {
      setOpenItem(activeParent.name)
    }
  }, [location.pathname, items])

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Platform</SidebarGroupLabel>

      <SidebarMenu>
        {items.map((item) => {
          const isOpen = openItem === item.name
          const isParentActive =
            item.children?.some((c) => location.pathname === c.path) ||
            location.pathname === item.path

          return (
            <Collapsible
              key={item.name}
              open={isOpen}
              onOpenChange={() =>
                setOpenItem(isOpen ? null : item.name)
              }
            >
              <SidebarMenuItem className="mb-5">
                {/* ===== Parent ===== */}
                <CollapsibleTrigger asChild>
                  <SidebarMenuButton
                    data-active={isParentActive ? "true" : undefined}
                    className="
                      flex justify-between items-center
                      hover:bg-purple-500 hover:text-white
                      data-[active=true]:bg-purple-500
                      data-[active=true]:text-white
                    "
                  >
                    <div className="flex items-center gap-2">
                      <item.icon  size={17}/>
                      <span className="text-base">{item.name}</span>
                    </div>

                    {item.children?.length && (
                      <ChevronDown
                        className={`transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    )}
                  </SidebarMenuButton>
                </CollapsibleTrigger>

                {/* ===== Submenu ===== */}
                {item.children?.length && (
                  <CollapsibleContent>
                    <SidebarMenuSub>
                      {item.children.map((subItem) => (
                        <SidebarMenuSubItem key={subItem.name}>
                          <NavLink to={subItem.path} end>
                            {({ isActive }) => (
                              <SidebarMenuSubButton
                                data-active={isActive ? "true" : undefined}
                                className="
                                text-sm
                                  hover:text-gray-700
                                  
                                  data-[active=true]:text-black
                                "
                              >
                                {subItem.name}
                              </SidebarMenuSubButton>
                            )}
                          </NavLink>
                        </SidebarMenuSubItem>
                      ))}
                    </SidebarMenuSub>
                  </CollapsibleContent>
                )}
              </SidebarMenuItem>
            </Collapsible>
          )
        })}
      </SidebarMenu>
    </SidebarGroup>
  )
}
