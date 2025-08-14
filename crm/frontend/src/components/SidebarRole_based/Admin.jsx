import React, { useState } from 'react';
import { Link } from "react-router-dom";
import { Menu, X, ChevronDown, ChevronRight } from "lucide-react";
import { menuItems } from "../../config/menuConfig";
import { useSelector } from 'react-redux';

const Admin = ({ isOpen, setIsOpen }) => {
  const user_info = useSelector((state) => state.auth.user);
  const SidebarItems = menuItems[user_info.role.toLowerCase()] || [];
  const [openMenu, setOpenMenu] = useState({});

  const handleSubmenu = (name) => {
    setOpenMenu((prev) => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <>
      {/* Backdrop only on mobile */}
      {isOpen && (
        <div
          onClick={() => setIsOpen(false)}
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed lg:static top-0 left-0 z-50
          h-[100vh] bg-[#13111C] border-r border-gray-600 text-white shadow-lg
           transition-transform duration-300
          ${isOpen ? "translate-x-0 lg:w-56" : "-translate-x-full lg:translate-x-0"}
        `}
      >
        <div className="h-full overflow-y-auto">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-700">
            <h2
              className={`text-xl font-bold transition-opacity duration-200 ${
                isOpen ? "opacity-100" : "opacity-0 hidden"
              }`}
            >
              CRM
            </h2>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="transition-transform duration-300"
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>

          {/* Menu */}
          <nav className="my-4 ">
            <ul>
              {SidebarItems.map((item, index) => {
                const Icon = item.icon;

                if (item.children) {
                  return (
                    <li key={index} className="group">
                      <div className="flex items-center p-4  hover:bg-[#161627] cursor-pointer transition-colors">
                       <span className='p-1 rounded-sm bg-gray-400'><Icon size={20} className="text-white " /></span> 
                        <span
                          className={`mx-4 transition-opacity duration-200 ${
                            isOpen ? "opacity-100" : "opacity-0 hidden"
                          }`}
                        >
                          {item.name}
                        </span>
                        {isOpen && (
                          openMenu[item.name] ? (
                            <ChevronDown
                              className="w-4 h-4 ml-auto"
                              onClick={() => handleSubmenu(item.name)}
                            />
                          ) : (
                            <ChevronRight
                              className="w-4 h-4 ml-auto"
                              onClick={() => handleSubmenu(item.name)}
                            />
                          )
                        )}
                      </div>

                      {item.children && openMenu[item.name] && (
                        <ul className={`ml-10 pl-2 border-l border-gray-600 ${isOpen ? "block" : "hidden"}`}>
                          {item.children.map((child) => (
                            <li key={child.name}>
                              <Link
                                to={child.path}
                                className="block py-2 px-2 text-sm text-gray-300 hover:text-white hover:bg-[#161627] rounded-md transition-colors"
                                onClick={() => setIsOpen(false)}
                              >
                                {child.name}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      )}
                    </li>
                  );
                }

                return (
                  <li key={index} className="group">
                    <Link
                      to={item.path}
                      className="flex items-center p-4 hover:bg-[#161627] cursor-pointer transition-colors"
                      onClick={() => setIsOpen(false)}
                    >
                      <Icon size={20} className="text-white" />
                      <span
                        className={`ml-4 transition-opacity duration-200 ${
                          isOpen ? "opacity-100" : "opacity-0 hidden"
                        }`}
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
