import React from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"


const Profile_settings = ({user_info}) => {
  return (
   <>
   
 {user_info?.image && (
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <img
        className="w-10 h-10 rounded-full cursor-pointer"
        src={user_info.image}
        alt="User profile"
      />
    </DropdownMenuTrigger>
    <DropdownMenuContent side="bottom" align="end" className="text-white bg-[#13111C] ">
      <DropdownMenuLabel>My Account</DropdownMenuLabel>
      <DropdownMenuSeparator />
      <DropdownMenuItem>Profile</DropdownMenuItem>
      <DropdownMenuItem>Billing</DropdownMenuItem>
      <DropdownMenuItem>Team</DropdownMenuItem>
      <DropdownMenuItem>Subscription</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
)}

   </>
  )
}

export default Profile_settings