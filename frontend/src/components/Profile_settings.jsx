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
import { User, CreditCard, Users, Package, LogOut, LoaderCircle, X } from "lucide-react"  // example icons
import { useDispatch } from 'react-redux'
import { logout } from '../redux/features/authSlice'
import { toast } from 'react-toastify'
import {persistor} from '../redux/Store'
const Profile_settings = ({ user_info }) => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [loading, setLoading] = React.useState(false)
  const [open, setOpen] = React.useState(false);

  const handleLogout = async (e) => {
    e.preventDefault()
    setLoading(true)
    const result = await dispatch(logout())
 
    navigate('/')
console.log(persistor)
    if (logout.fulfilled.match(result)) {
         await persistor.purge()
      localStorage.removeItem("persist:root");
setLoading(false)
  
      toast.success(result.payload.message)

    } else {
      toast.error(result.payload?.message)
    }

  }
  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <img
          className="w-10 h-10 rounded-full cursor-pointer object-cover"
          src={user_info?.imageKitImage || "data:image/png;base64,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"}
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
            src={user_info?.imageKitImage}
            alt="User profile"
          />
          <div>
            <h1 className="font-semibold">{user_info.name}</h1>
            <p className="text-sm text-red-500">{user_info.role}</p>
          </div>
        </div>



        <DropdownMenuItem onSelect={() => navigate('/profile_edit')} className="flex items-center gap-2 mt-3">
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
      <DropdownMenuItem
  onClick={handleLogout}
  className="flex items-center justify-center gap-2 text-base text-red-500"
>
  {loading ? (
    <div className="flex items-center justify-center w-full py-2">
      <LoaderCircle className="animate-spin text-red-500 w-5 h-5" />
      <span className="ml-2 font-medium text-red-500">Signing Out...</span>
    </div>
  ) : (
    <>
      <LogOut size={17} />
      <span className="hover:text-red-600 cursor-pointer">Sign Out</span>
    </>
  )}
</DropdownMenuItem>

      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export default Profile_settings
