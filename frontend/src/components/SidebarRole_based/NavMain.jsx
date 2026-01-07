  "use client"

  import { ChevronRight } from "lucide-react"
  import { NavLink, useLocation } from "react-router-dom"

  import {
    Collapsible,
    CollapsibleContent,
    CollapsibleTrigger,
  } from "@/components/ui/collapsible"

  import {
    SidebarGroup,
    SidebarGroupLabel,
    SidebarMenu,
    SidebarMenuAction,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarMenuSub,
    SidebarMenuSubButton,
    SidebarMenuSubItem,
  } from "@/components/ui/sidebar"

  export function NavMain({ items }) {
    const location = useLocation()

    return (
      <SidebarGroup>
        <SidebarGroupLabel>Platform</SidebarGroupLabel>

        <SidebarMenu>
          {items.map((item) => {
            // auto-open parent if any child is active
            const isParentActive =
              item.children?.some((c) => location.pathname === c.path) ||
              location.pathname === item.path

            return (
              <Collapsible
                key={item.name}
                asChild
                defaultOpen={isParentActive}
              >
                <SidebarMenuItem className="mb-5">
                  {/* ===== Parent ===== */}
                  <SidebarMenuButton
                    asChild
                    className="
                      hover:bg-purple-500 hover:text-white
                      data-[active=true]:bg-purple-500
                      data-[active=true]:text-white
                    "
                  >
                    <NavLink
                      to={
                        item.children?.length
                          ? item.children[0].path
                          : item.path
                      }
                      data-active={isParentActive ? "true":undefined  }
                    >
                      <item.icon />
                      <span>{item.name}</span>
                    </NavLink>
                  </SidebarMenuButton>

                  {/* ===== Toggle arrow ===== */}
                  {item.children?.length && (
                    <>
                      <CollapsibleTrigger asChild>
                        <SidebarMenuAction
                          className="data-[state=open]:rotate-90"
                        >
                          <ChevronRight />
                        </SidebarMenuAction>
                      </CollapsibleTrigger>

                      {/* ===== Submenu ===== */}
                      <CollapsibleContent>
                        <SidebarMenuSub>
                          {item.children.map((subItem) => (
                            <SidebarMenuSubItem key={subItem.name}>
                              <SidebarMenuSubButton
                                asChild
                                className="
                                  hover:border-1 hover:text-gray-700
                                  data-[active=true]:bg-purple-600
                                  data-[active=true]:text-white
                                "
                              >
                                <NavLink
                                  to={subItem.path}
                                  data-active={({ isActive }) => isActive ? "true" : undefined  }
                                >
                                  {subItem.name}
                                </NavLink>
                              </SidebarMenuSubButton>
                            </SidebarMenuSubItem>
                          ))}
                        </SidebarMenuSub>
                      </CollapsibleContent>
                    </>
                  )}
                </SidebarMenuItem>
              </Collapsible>
            )
          })}
        </SidebarMenu>
      </SidebarGroup>
    )
  }
