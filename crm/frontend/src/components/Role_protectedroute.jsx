import React from 'react'
import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'


export const Role_protectedroute = ({allowedRoles, children}) => {
    const userExist = useSelector((state) => state.auth.user)
    const role = useSelector((state) => state.auth.role)

    if(!userExist){
      console.log("inside access token")
        return <Navigate to="/signin" replace/>
    }   
      if(!allowedRoles.includes(role)){
        if(role == "admin"){
             return <Navigate to="/admin_dashboard" replace/>
        }
          if(role == "superadmin"){
             return <Navigate to="/dashboard" replace/>
        }
           
     
        }
           return children
}
