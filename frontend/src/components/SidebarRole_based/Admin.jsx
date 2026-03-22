import React, { useState, useEffect } from 'react';
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import { menuItems } from "../../config/menuConfig";
import { useSelector } from 'react-redux';

const Admin = ({ isOpen, setIsOpen }) => {
  const user_info = useSelector((state) => state.auth.user);
  const SidebarItems = menuItems[user_info.role.toLowerCase()] || [];
  const [openMenu, setOpenMenu] = useState({});
  const [active, setIsActive] = useState(0);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);


  // Detect screen size for desktop vs mobile behavior
  useEffect(() => {
    const handleResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleSubmenu = (name) => {
    setOpenMenu((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <>
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      <aside
        onMouseEnter={() => isDesktop && setIsOpen(true)}
        onMouseLeave={() => isDesktop && setIsOpen(false)}
        className={`
          fixed lg:static top-0 left-0 z-50
          h-screen bg-white border-r border-gray-300 
          transition-all duration-300
          ${isOpen ? "translate-x-0 lg:w-56" : "-translate-x-full lg:translate-x-0 lg:w-16"}
        `}
      >
        {/* Header */}
        <div className="flex items-center justify-between py-[17px] px-4 bg-white border-1 border-gray-300 sticky top-0 z-10">
          <h2
            className={`text-xl text-black font-bold transition-opacity duration-200 ${
              isOpen ? "opacity-100" : "opacity-0 hidden"
            }`}
          >
            CRMS
          </h2>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="transition-transform duration-300"
          >
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>

        {/* Scrollable menu area with header height subtracted */}
        <div
          className="sidebar overflow-y-auto"
          style={{ height: "calc(100vh - 68px)" }} // Adjust this if header height changes
        >
          <nav className="my-4">
            <ul className="px-2">
              {SidebarItems.map((item, index) => {
                const Icon = item.icon;

                if (item.children) {
                  return (
                    <li
                      key={index}
                      className="group mb-2"
                      onClick={() => !isDesktop && setIsActive(index)}
                      onMouseEnter={() => isDesktop && setIsActive(index)}
                    >
                      <div
                        className={`
                          flex items-center px-2 py-2 rounded-md cursor-pointer transition-colors
                          ${active === index ? "bg-purple-500 text-white" : "hover:bg-purple-100 text-gray-800"}
                        `}
                        onClick={() => handleSubmenu(item.name)}
                      >
                        <span
                          className={`
                            p-1 rounded-md transition-colors
                            ${active === index ? "bg-purple-500 text-white" : "bg-gray-100 text-gray-600 group-hover:bg-purple-500 group-hover:text-white"}
                          `}
                        >
                          <Icon size={20} />
                        </span>
                        <span
                          className={`
                            mx-4 font-medium transition-opacity duration-200
                            ${isOpen ? "opacity-100" : "opacity-0 hidden"}
                          `}
                        >
                          {item.name}
                        </span>
                        {isOpen &&
                          (openMenu[item.name] ? (
                            <ChevronDown className="w-4 h-4 ml-auto text-gray-400" />
                          ) : (
                            <ChevronRight className="w-4 h-4 ml-auto text-gray-400" />
                          ))}
                      </div>

                      {item.children && openMenu[item.name] && (
                        <ul className={`ml-10 ${isOpen ? "block" : "hidden"}`}>
                          {item.children.map((child) => (
                            <li key={child.name}>
                              <Link
                                to={child.path}
                                className="flex items-center gap-2 py-1 text-sm text-gray-600 hover:text-purple-500"
                                onClick={() => setIsOpen(false)}
                              >
                                <span className="w-2 h-2 bg-gray-400 rounded-full"></span>
                                {child.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                }

                // Simple menu links
                return (
                  <li
                    key={index}
                    className="group mb-2"
                    onClick={() => !isDesktop && setIsActive(index)}
                    onMouseEnter={() => isDesktop && setIsActive(index)}
                  >
                    <Link
                      to={item.path}
                      className={`
                        flex items-center px-2 py-2 rounded-md cursor-pointer transition-colors 
                        ${active === index ? "bg-purple-500 text-white" : "hover:bg-purple-100 text-gray-800"}
                      `}
                      onClick={() => setIsOpen(false)}
                    >
                      <span
                        className={`
                          p-1 rounded-md transition-colors
                          ${active === index ? "bg-purple-500 text-white" : "bg-gray-100 text-gray-600 group-hover:bg-purple-500 group-hover:text-white"}
                        `}
                      >
                        <Icon size={20} />
                      </span>
                      <span
                        className={`
                          mx-4 font-medium transition-opacity duration-200
                          ${isOpen ? "opacity-100" : "opacity-0 hidden"}
                        `}
                      >
                        {item.name}
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </aside>
    </>
  );
};

export default Admin;
