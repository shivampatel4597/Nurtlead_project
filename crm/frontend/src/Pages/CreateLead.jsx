import React from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch , useSelector} from 'react-redux';
import { createLeads } from '../redux/features/leadSlice';
import { LoaderCircle, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
const CreateLead = () => {
    const leads = useSelector(state => state.lead.leads)
  console.log("edit form", leads)
  const[loading, setLoading] = React.useState(false)
 

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const {
    register,
    handleSubmit, reset,
    formState: { errors }
  } = useForm();

  const onSubmit = async (user) => {
    console.log(user);
    setLoading(true)
    await dispatch(createLeads({user}))
    // you can send `data` to backend here
    setLoading(false)

    navigate('/dashboard/Leads')
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 p-4 ">
  <div className="w-full max-w-4xl bg-[#1F2937]  rounded-lg shadow-md md:flex-row overflow-hidden">
        
        {/* Left Image Section */}
       

        {/* Right Form Section */}
        <div className=" w-full p-8">
          <div className='flex  items-center justify-between '>
  <h1 className="text-2xl font-semibold text-white mb-6  p-2">Create Lead</h1> 
  <button className='bg-white hover:bg-gray-300 cursor-pointer' onClick={()=>navigate(-1)}><X/></button>
  
          </div>
      
      

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 ">
            
            {/* Name Input */}
            <div>
              <label htmlFor="name" className="block mb-1 font-medium text-gray-700 text-white">Lead Name</label>
              <input id="name"
                type="text"
                {...register("name", { required: "Name is required" })}
                placeholder="Enter your name"
                className="w-full  px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            {/* Email Input */}
            <div>
                 <label htmlFor="email" className=" text-white block mb-1 font-medium text-gray-700">Email</label>
              <input
              id="email"
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[\w-]+@([\w-]+\.)+[\w-]{2,4}$/,
                    message: "Enter a valid email"
                  }
                })}
                placeholder="Enter email"
                className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Mobile Input */}
            <div>
                 <label htmlFor="phone" className="block mb-1 font-medium text-gray-700">Phone no</label>
              <input
              id="phone"
                type="tel"
                {...register("phone", {
                  required: "Mobile number is required",
                  pattern: {
                    value: /^[6-9]\d{9}$/,
                    message: "Enter a valid 10-digit mobile number"
                  }
                })}
                placeholder="Enter mobile number"
                className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              {errors.mobile && (
                <p className="text-red-500 text-sm mt-1">{errors.mobile.message}</p>
              )}
            </div>


            {/* Submit Button */}
            <div className='flex  items-center  justify-center gap-4 ' >
               <div className="text-center">
              <button
                type="submit"
                className=" hover:bg-red-300 text-red-600 font-semibold px-10 py-4 rounded-md transition border-1  border-red-300"
                onClick={()=>reset()}

              >
                Cancel
              </button>
            </div>
              <div className="text-center">
              <button
                type="submit"
                className="bg-blue-600 hover:bg-purple-700 text-white font-semibold px-10 py-4 rounded-md transition"
              >
                {loading ? <LoaderCircle/>:'Submit'}
              </button>
            </div>
            </div>
          
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateLead;
