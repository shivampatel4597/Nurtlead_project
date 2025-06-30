import React from 'react'
import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'


export const Role_protectedroute = ({allowedRoles, children}) => {
    const access_token = useSelector((state) => state.auth.access_token)
    const role = useSelector((state) => state.auth.role)

    if(!access_token){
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
