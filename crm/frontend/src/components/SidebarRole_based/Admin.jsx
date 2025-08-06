import React,{useState} from 'react'
import { Link } from "react-router-dom";
import { Menu, X,  ChevronDown, ChevronRight} from "lucide-react";
import { menuItems } from "../../config/menuConfig"

import { useSelector } from 'react-redux';

const Admin = ({isOpen, setIsOpen}) => {
    const user_info = useSelector((state)=> state.auth.user)
    // console.log(user_info.role)
    const SidebarItems =menuItems[user_info.role.toLowerCase()] || []
    const[openMenu, setOpenMenu] = useState({})
      const handleSubmenu = (name)=>{
        setOpenMenu((prev)=>({...prev, [name] : !prev[name]}))
      }
  return (
    <>
      <aside className="flex flex-col fixed top-0 left-0 h-screen bg-[#13111C]  border-r-1  border-gray-600 text-white overflow-y-auto shadow-lg">
      <div className={`${isOpen ? "w-55" : "w-20"} transition-all duration-300 h-full overflow-y-auto overflow-hidden `} >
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
            <span
              className="inline-block transition-transform duration-300 cursor-pointer"
              style={{ transform: isOpen ? "rotate(90deg)" : "rotate(0deg)" }}
            >
              {isOpen ? <X /> : <Menu />}
            </span>
          </button>
        </div>

        <nav className="my-4">
          <ul>
            {SidebarItems.map((item, index) => {
              const Icon = item.icon;

              if (item.children){
                return (
                     <li key={index} className="group">
                  <div
                   
                    className="flex items-center p-4 hover:bg-[#161627] cursor-pointer transition-colors "  
                  >
                    <Icon  size={20} className="  text-white "  onClick={()=> setIsOpen(!isOpen)}/>
                    <span
                      className={`mx-4 transition-opacity duration-200 ${
                        isOpen ? "opacity-100" : "opacity-0 hidden"
                      }`}
                    >
                      {item.name}
                    </span>
                  {isOpen &&  (item.children && (openMenu[item.name] ? (<ChevronDown className=" w-4 h-4"  onClick={()=>handleSubmenu(item.name)}/>) : (<ChevronRight className=" w-4 h-4"  onClick={()=>handleSubmenu(item.name)}/>)  ))}
                  </div>

                  {item.children && openMenu[item.name] && (
                    <ul className={`ml-10 pl-2 border-l border-gray-600 ${isOpen ? "block" : "hidden"}`}>
                      {item.children.map((child) => (
                        <li
                          key={child.name}
                        
                        >
                    <Link
          to={child.path}
          className="block py-2 px-2 text-sm text-gray-300 hover:text-white hover:bg-[#161627] rounded-md transition-colors"
        >
          {child.name}
        </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
                )
              }
              return (
                <li key={index} className="group">
                  <Link
                    to={item.path}
                    className="flex items-center p-4 hover:bg-gray-700 cursor-pointer transition-colors"
                  >
                    <Icon size={20} className="  text-white"  onClick={()=> setIsOpen(!isOpen)}/>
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
  )
}

export default Admin