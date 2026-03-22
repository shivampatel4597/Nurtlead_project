import React from 'react'

const Services = () => {
  return (
 <>
   <div className="min-h-screen bg-white text-[#0A0A0A] font-sans flex items-center justify-center p-4 mt-16">
      <div className="container mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
        {/* Left Section */}
        <div className="flex flex-col space-y-8 lg:p-12">
          {/* Tag */}
          <div className="flex items-center space-x-2 bg-[#F5F3FF] text-[#6941C6] py-2 px-4 rounded-full w-fit">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zM9.5 13.5l4-4 1.5 1.5-4 4-1.5-1.5zm-.707-1.293L8.5 13.5l4 4 1.5-1.5-4-4-1.5 1.5z" />
            </svg>
            <span className="font-medium text-sm">The Future of Lead Nurturing</span>
          </div>

          {/* Title */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight tracking-tighter">
            <span className="text-[#0A0A0A]">Transform Your</span> <br />
            <span className="text-[#6941C6]">Lead Management</span> <br />
            <span className="text-[#0A0A0A]">Forever</span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-[#667085] leading-relaxed max-w-xl">
            At Nurtleads, we go beyond just a CRM — we provide a complete lead nurturing ecosystem that helps your business capture, engage, and convert leads faster than ever.
          </p>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="bg-[#6941C6] text-white font-semibold py-3 px-6 rounded-lg shadow-md transition-all duration-300 hover:bg-[#53389A]">
              Start Your Free Trial
            </button>
            <button className="bg-[#F5F3FF] text-[#6941C6] font-semibold py-3 px-6 rounded-lg shadow-md transition-all duration-300 hover:bg-[#EBE9FE]">
              Watch Demo
            </button>
          </div>
          
          {/* Stats Section */}
          <div className="flex flex-col sm:flex-row space-y-6 sm:space-y-0 sm:space-x-12 mt-8">
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-bold text-[#0A0A0A]">1M+</span>
              <span className="text-[#667085] text-sm">Business Owners</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-bold text-[#0A0A0A]">99.9%</span>
              <span className="text-[#667085] text-sm">Uptime</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-bold text-[#0A0A0A]">24/7</span>
              <span className="text-[#667085] text-sm">Support</span>
            </div>
          </div>

        </div>

        {/* Right Section - Image */}
        <div className="flex justify-center items-center p-4">
          <div className="relative w-full max-w-lg lg:max-w-none rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://cdn-dynmedia-1.microsoft.com/is/image/microsoftcorp/InviteGuests?resMode=sharp2&op_usm=1.5,0.65,15,0&wid=2000&hei=1200&qlt=75&fit=constrain" 
              alt="Team of professionals working on lead management" 
              className="w-full h-auto object-cover" 
            />
          </div>
        </div>
      </div>
    </div>
 
 </>
  )
}

export default Services