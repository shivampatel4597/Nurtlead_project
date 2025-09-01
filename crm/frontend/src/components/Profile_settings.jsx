import React from 'react'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { useNavigate } from 'react-router-dom'
import { User, CreditCard, Users, Package ,  LogOut } from "lucide-react"  // example icons


const Profile_settings = ({ user_info }) => {
  const navigate = useNavigate()
  if (!user_info?.image) return null
   console.log(user_info.image)
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <img
          className="w-10 h-10 rounded-full cursor-pointer"
          src={user_info.image}
          alt="User profile"
        />
      </DropdownMenuTrigger>

      <DropdownMenuContent
        side="bottom"
        align="end"
        className="lg:w-64 text-black bg-white p-3 rounded-lg shadow-md"
      >
        {/* User info header */}
        <div className="flex items-center gap-3 border p-2 rounded-md bg-gray-100">
          <img
            className="w-10 h-10 rounded-full"
            src={user_info.image}
            alt="User profile"
          />
          <div>
            <h1 className="font-semibold">{user_info.name}</h1>
            <p className="text-sm text-red-500">{user_info.role}</p>
          </div>
        </div>

   

        <DropdownMenuItem onSelect={()=>navigate('/profile_edit')} className="flex items-center gap-2 mt-3">
          <User size={16} />
          <span>Profile</span>
        </DropdownMenuItem>

        <DropdownMenuItem className="flex items-center gap-2">
          <CreditCard size={16} />
          <span>Billing</span>
        </DropdownMenuItem>

        <DropdownMenuItem className="flex items-center gap-2">
          <Users size={16} />
          <span>Team</span>
        </DropdownMenuItem>

        <DropdownMenuItem className="flex items-center gap-2">
          <Package size={16} />
          <span>Subscription</span>
        </DropdownMenuItem>
    
        <DropdownMenuSeparator className="mt-5 mb-3" />
   <DropdownMenuItem  className="flex items-center gap-2 text-semibold text-base text-red-500">
          <LogOut  size={17} color="red" />
          <span className='hover:text-red-500'>Sign Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default Profile_settings
