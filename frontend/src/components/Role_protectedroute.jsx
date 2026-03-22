import React from 'react'
import { Navigate } from 'react-router-dom'
import { useSelector } from 'react-redux'


export const Role_protectedroute = ({allowedRoles, children}) => {
    const userExist = useSelector((state) => state.auth.user)
    const role = useSelector((state) => state.auth.role)
// console.log(userExist)
//   console.log("this is role", role)
    if(!userExist){
      console.log("inside access token")
        return <Navigate to="/signin" replace/>
    }   
        
     if (!allowedRoles.includes(role.toLowerCase())) {

    return <Navigate to="/notauthorized" replace />;
  }
           return children
}
