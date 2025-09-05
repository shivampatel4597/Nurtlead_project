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
import { useDispatch } from 'react-redux'
import { logout } from '../redux/features/authSlice'
import { toast } from 'react-toastify'
const Profile_settings = ({ user_info }) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  console.log(user_info)
  if (!user_info?.imageKit) return null

  const handleLogout = async()=>{
   const result = await dispatch(logout())
       navigate('/')

   if(logout.fulfilled.match(result)){
      
    toast.success(result.payload.message)
    
   }else{
     toast.error(result.payload?.message)
   }
     
  }
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <img
          className="w-10 h-10 rounded-full cursor-pointer"
          src={user_info.imageKit}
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
            src={user_info.imageKit}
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
   <DropdownMenuItem onClick={handleLogout}  className="flex items-center gap-2 text-semibold text-base text-red-500">
          <LogOut  size={17} color="red" />
          <span className='hover:text-red-500'>Sign Out</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default Profile_settings
