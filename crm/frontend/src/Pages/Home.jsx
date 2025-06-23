import React from 'react'

const Home = () => {
  console.log("something",import.meta.env.VITE_API_BASE_URL);

  return (
    <div className="min-h-screen  ">
    {/* Hero Section */}
    <section className="bg-black text-white py-20 px-6 text-center h-screen flex flex-col items-center justify-center">
      <h1 className="text-4xl md:text-6xl font-bold mb-4">Welcome to WebSociate CRM</h1>
      <p className="text-lg md:text-xl max-w-2xl mx-auto mb-6">
        Manage your clients, sales, and reports efficiently in one powerful platform.
      </p>
      <a
        href="/signup"
        className="inline-block bg-blue-600 text-white font-semibold px-6 py-3 rounded-full shadow hover:bg-blue-300 hover:text-black transition"
      >
        Get Started
      </a>
    </section>

    {/* Features Section */}
    <section className="py-16 px-6 bg-gray-800 ">
      <h2 className="text-3xl font-bold text-center text-white mb-10">Core Features</h2>
      <div className="grid gap-8 md:grid-cols-3 max-w-6xl mx-auto ">
        {[
          {
            title: "Client Management",
            desc: "Track and manage your clients with detailed profiles and contact history.",
            icon: "👥",
          },
          {
            title: "Analytics Reports",
            desc: "Get insights and data-driven reports to grow your business.",
            icon: "📊",
          },
          {
            title: "Team Collaboration",
            desc: "Assign tasks, set reminders, and work together efficiently.",
            icon: "🤝",
          },
        ].map((feature, idx) => (
          <div
            key={idx}
            className=" bg-gradient-to-br from-white via-gray-100 to-white rounded-xl shadow-md p-6 text-center cursor-pointer hover:shadow-lg transform transition-transform duration-300 hover:scale-105"
          >
            <div className="text-5xl mb-4">{feature.icon}</div>
            <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600">{feature.desc}</p>
          </div>
        ))}
      </div>
    </section>

    {/* Call to Action */}
    <section className="bg-blue-700 text-white py-16 text-center px-6">
      <h2 className="text-3xl font-bold mb-4">Start managing your CRM today!</h2>
      <p className="mb-6 text-lg">Sign up and transform how your business operates.</p>
      <a
        href="/signup"
        className="inline-block bg-white text-blue-700 font-semibold px-6 py-3 rounded-full shadow hover:bg-blue-100 transition"
      >
        Join Now
      </a>
    </section>
  </div>
  )
}

export default Home