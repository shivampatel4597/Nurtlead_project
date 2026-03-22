import React from 'react'
import { CircleCheckBig  } from 'lucide-react';
// Assuming scalodashboard.jpg is correctly imported
import scalodashboard from '../assets/scalodashboard.jpg';

const Home = () => {
  const features = [
    "Capture more leads",
    "Nurture with powerful email automation",
    "Assign and track tasks with your team",
    "Connect your favorite apps & platforms",
    "Scale without stress",
  ];

    const keyFeatures = [
    {
      title: "Lead Management",
      description: "Capture leads from websites, landing pages, or imports. Organize and segment contacts effortlessly. Track every interaction & touchpoint in one dashboard."
    },
    {
      title: "Email Nurturing & Automation",
      description: "Send personalized email sequences. Schedule campaigns and follow-ups. Ready-to-use templates for every industry. Track open rates, clicks, and conversions."
    },
    {
      title: "Team & Task Management",
      description: "Assign leads to your team members. Create and manage tasks in real-time. Track progress and productivity. Collaborate with notes, reminders, and notifications."
    },
      {
      title: "Team & Task Management",
      description: "Assign leads to your team members. Create and manage tasks in real-time. Track progress and productivity. Collaborate with notes, reminders, and notifications."
    },
      {
      title: "Team & Task Management",
      description: "Assign leads to your team members. Create and manage tasks in real-time. Track progress and productivity. Collaborate with notes, reminders, and notifications."
    }
  ];
  return (
    <div className="bg-[#F7F4ED] min-h-screen">
      <main className="max-w-7xl mx-auto px-4 md:px-8 lg:px-12">
        {/* Hero Section */}
        <section className="bg-[#F7F4ED] py-16 flex flex-col-reverse lg:flex-row items-center justify-between">
          {/* Text Content */}
          <div className="w-full lg:w-1/2 flex flex-col items-center md:items-start text-center md:text-left pt-12 lg:pt-0">
            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl font-bold leading-tight mb-5">
              Turn Every Lead Into testing crm2dddddddddddd<br className="hidden lg:block" />a Long-Term  <br className="hidden lg:block" />with Nurtleads
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg md:text-xl text-gray-700 leading-relaxed max-w-2xl mb-10">
              All-in-one platform to capture, nurture, and manage your leads.
              From email automation to task management and seamless integrations—grow smarter, not harder.
            </p>

            <div className='flex flex-col sm:flex-row items-center gap-5 mb-5'>
              {/* Book a Demo Button */}
              <button className="w-full sm:w-auto bg-transparent text-gray-900 border-2 border-gray-900 rounded-md py-3 px-6 text-lg font-semibold cursor-pointer transition-colors duration-300 hover:bg-gray-900 hover:text-white">
                Book a Demo
              </button>
              
              {/* Start Free Trial Button */}
              <button className="w-full sm:w-auto bg-blue-600 text-white rounded-md py-3 px-6 text-lg font-semibold cursor-pointer transition-colors duration-300 hover:bg-blue-700 hover:text-white">
                Start Free Trial
              </button>
            </div>

            {/* Sub-text */}
            <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-5 text-base text-gray-600">
              <span>No credit card required</span>
              <span>14-day free trial</span>
            </div>
          </div>

          {/* Image Container */}
          <div className="w-full lg:w-1/2 flex justify-center items-center p-4">
            <div className="bg-blue-600 rounded-lg p-2 md:p-4">
              <img src={scalodashboard} alt="Nurtleads Dashboard" className="max-w-full h-auto rounded-md" />
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="bg-[#F7F4ED] py-16">
          <div className="max-w-4xl mx-auto text-center ">
            {/* Main Heading */}
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Why Nurtleads?
            </h2>

            {/* Description Paragraph */}
            <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-12 max-w-3xl mx-auto">
              Managing leads isn't just about collecting data—it's about building relationships. Nurtleads helps
              businesses streamline their lead nurturing, team collaboration, and customer communication in one
              simple platform.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 justify-items-center">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-start bg-gray-50 border border-gray-200 rounded-lg p-6 text-left shadow-sm hover:shadow-md transition-shadow duration-300 w-full sm:max-w-xs"
                >
                  <CircleCheckBig className="w-6 h-6 text-gray-500 mr-3 flex-shrink-0" />
                  <p className="text-lg font-medium text-gray-800">{feature}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

          <section className="bg-[#F7F4ED] py-16 px-6 sm:px-10 lg:px-5">
      <div className="max-w-7xl mx-auto text-center">
        {/* Main Heading */}
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
          Key Features
        </h2>

        {/* Description Paragraph */}
        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-12 max-w-3xl mx-auto">
          Everything you need to capture, nurture, and convert leads into loyal customers.
        </p>

        {/* Features Grid */}
        <div className=" grid grid-cols-1 md:grid-cols-3 gap-8">
          {keyFeatures.map((feature, index) => (
            <div
              key={index}
              className="flex flex-col items-start text-left p-6 border-1 rounded-md"
            >
              <h3 className="text-2xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-base text-gray-700 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>

      <section className="bg-[#F7F4ED] py-16 px-6 sm:px-10 lg:px-5">
      <div className="max-w-7xl mx-auto flex flex-col-reverse md:flex-row items-center justify-between gap-12">
        {/* Left-side Text Content */}
        <div className="w-full md:w-1/2 flex flex-col items-center md:items-start text-center md:text-left">
          {/* Heading */}
          <h2 className="text-4xl sm:text-5xl font-bold leading-tight mb-6 text-gray-900">
            Most CRMs store leads only but <br className="hidden md:block" />Nurtleads nurture and convert <br className="hidden md:block" />them to customers
          </h2>

          {/* Description */}
          <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-8 max-w-2xl">
            Replace messy spreadsheets with a smarter CRM. From first contact to
            closed deal—track it all in Nurtleads. Grow faster with less effort through
            automation.
          </p>

          {/* Button */}
          <button className="bg-gray-900 text-white font-semibold py-3 px-8 rounded-md shadow-lg hover:bg-gray-700 transition-colors duration-300">
            Try Nurtleads Free
          </button>
        </div>

        {/* Right-side Image Container */}
        <div className="w-full md:w-1/2 flex justify-center items-center">
          <img
            src="https://nurture-lead-grow.lovable.app/assets/team-collaboration-Brj9Kbz3.jpg"
            alt="Team working with Nurtleads dashboard"
            className="w-full max-w-lg md:max-w-full h-auto rounded-lg shadow-xl"
          />
        </div>
      </div>
    </section>

    <section className="bg-[#F7F4ED]  py-16 px-6 sm:px-10 lg:px-20 text-center">
      <div className="max-w-4xl mx-auto">
        {/* Main Heading */}
        <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 leading-tight mb-6">
          Stop Losing Leads. Start Nurturing with Nurtleads.
        </h2>

        {/* Description Paragraph */}
        <p className="text-lg sm:text-xl text-gray-700 leading-relaxed mb-10 max-w-3xl mx-auto">
          Get everything you need to capture, nurture, and close deals—all in one place.
        </p>

        {/* Button */}
        <button className="bg-transparent text-gray-900 border-2 border-gray-900 rounded-md py-3 px-8 text-lg font-semibold cursor-pointer transition-colors duration-300 hover:bg-gray-900 hover:text-white mb-8">
          Book a Demo with Our Experts
        </button>

        {/* Sub-text Features */}
        <div className="flex flex-col sm:flex-row justify-center gap-y-2 sm:gap-x-8 text-base text-gray-600 mb-16">
          <span>14-day free trial</span>
          <span>No setup fees</span>
          <span>Cancel anytime</span>
        </div>

        {/* Tagline */}
        <p className="text-sm italic text-gray-500 max-w-2xl mx-auto">
          "Every day without nurturing leads is money left on the table. Start with Nurtleads now and see the difference in 7 days."
        </p>
      </div>
    </section>
      </main>
    </div>
  )
}

export default Home