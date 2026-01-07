import React from "react"
import { useNavigate } from "react-router-dom"
import { ArrowLeft, ArrowRight } from "lucide-react"

const PageNavigation = () => {
  const navigate = useNavigate()

  return (
    <div className="flex items-center justify-end gap-3 mb-5">
      
      {/* Back */}
      <button
        onClick={() => navigate(-1)}
        className="
          w-10 h-10
          flex items-center justify-center
          rounded-full
          bg-white
          border border-gray-200
          text-gray-700
          shadow-sm
          hover:bg-gray-100 hover:text-gray-900
          transition
        "
        aria-label="Go back"
      >
        <ArrowLeft size={18} />
      </button>

      {/* Forward */}
      <button
        onClick={() => navigate(1)}
        className="
          w-10 h-10
          flex items-center justify-center
          rounded-full
          bg-white
          border border-gray-200
          text-gray-700
          shadow-sm
          hover:bg-gray-100 hover:text-gray-900
          transition
        "
        aria-label="Go forward"
      >
        <ArrowRight size={18} />
      </button>

    </div>
  )
}

export default PageNavigation
