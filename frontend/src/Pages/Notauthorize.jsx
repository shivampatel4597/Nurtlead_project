import React from 'react'
import { ShieldOff } from 'lucide-react'
const Notauthorize = () => {
  return (
<>
<div className="min-h-screen bg-gradient-to-r from-red-50 to-red-100 flex flex-col items-center justify-center px-4">
      <div className="bg-white shadow-xl rounded-2xl p-8 max-w-md w-full text-center">
        <div className="flex justify-center mb-4">
          <ShieldOff className="text-red-500 w-16 h-16" />
        </div>
        <h1 className="text-3xl font-bold text-red-600 mb-2">Access Denied</h1>
        <p className="text-gray-600 mb-6">
          You are not authorized to view this page. Please contact your administrator or try logging in with the correct credentials.
        </p>
        <a
          href="/"
          className="inline-block px-6 py-2 text-white bg-red-500 hover:bg-red-600 rounded-md shadow-md transition duration-200"
        >
          Return to Homepage
        </a>
      </div>
    </div>


</>
  )
}

export default Notauthorize