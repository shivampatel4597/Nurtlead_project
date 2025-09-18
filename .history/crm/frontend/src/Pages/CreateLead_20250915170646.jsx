import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import Select from 'react-select'
import CreatableSelect from 'react-select/creatable';

import { useDispatch , useSelector} from 'react-redux';
import { createLeads } from '../redux/features/leadSlice';
import { LoaderCircle, X } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useMemo } from 'react';
import { fetchLeads } from '../redux/features/leadSlice';
const CreateLead = () => {

  
const leads = useSelector(state => state.lead.leads || []);
const requirementOptions = useMemo(() => {
  const requirements = leads.flatMap(lead => lead.requirement || []);
  const uniqueRequirements = [...new Set(requirements)];
  return uniqueRequirements.map(req => ({ value: req, label: req }));
}, [leads]);

  const[loading, setLoading] = React.useState(false)
 

  const dispatch = useDispatch()
  const navigate = useNavigate()
//   const requirementOptions = [
//   { value: "Old Data", label: "Old Data" },
//   { value: "Website", label: "Website" },
//   { value: "Landing Page", label: "Landing Page" },
//   { value: "Blog", label: "Blog" },
// ];
  const {control,
    register,
    handleSubmit, reset,
    formState: { errors }
  } = useForm();

  const onSubmit = async (leads) => {
   
    const finalLeads = {...leads, requirement: leads.requirement.map((item)=> item.value)}
    console.log(finalLeads)
    setLoading(true)
    await dispatch(createLeads(finalLeads))
    // you can send `data` to backend here
    setLoading(false)

    navigate('/Leads')
  };

  return (
    <div className="flex md:items-center md:justify-center min-h-screen  p-4 ">
  <div className="w-full max-w-2xl   shadow-md border-1 rounded-sm md:flex-row overflow-hidden">
        
        {/* Left Image Section */}
       

        {/* Right Form Section */}
        <div className=" w-full p-8">
          <div className='flex  items-center justify-between mb-4'>
  <h1 className="text-2xl font-semibold text-black   ">Create Lead</h1> 
  <button className='bg-red-500 text-white rounded-sm cursor-pointer' onClick={()=>navigate(-1)}><X/></button>
  
          </div>
      
      

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 ">
            
            {/* Name Input */}
            <div>
              <label htmlFor="name" className="block mb-1 font-medium text-gray-500 ">Lead Name</label>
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
                 <label htmlFor="email" className=" text-gray-500 block mb-1 font-medium ">Email</label>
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
                 <label htmlFor="phone" className="block mb-1 font-medium text-gray-500">Phone no</label>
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

               {/* Requirements */}
          <div className="flex flex-col rounded-lg py-2 px-1 shadow-sm ">
            <label htmlFor="persons" className="text-md text-gray-500 mb-1">Lead Requirements <span className='text-red-600'>*</span></label>
         <Controller
  name="requirement"
  control={control}
  render={({ field }) => (
    <CreatableSelect
      {...field}
      isMulti
      options={requirementOptions}
      onChange={(value) => field.onChange(value)}
   styles={{
  control: (base, state) => ({
    ...base,
    backgroundColor: '#f9f9f9',        // light gray background

    boxShadow: state.isFocused ? '0 0 0 2px rgba(79,70,229,0.2)' : 'none', // subtle shadow on focus
    borderRadius: '8px',
    minHeight: '44px',
   
  }),
  multiValue: (base) => ({
    ...base,
    backgroundColor: '#4f46e5',  // nice blue chip
    borderRadius: '16px',
    padding: '0 6px',
  }),
  multiValueLabel: (base) => ({
    ...base,
    color: 'white',
    fontWeight: '600',
    fontSize: '0.85rem',
    paddingRight: '4px',
  }),
  multiValueRemove: (base) => ({
    ...base,
    color: 'white',
    cursor: 'pointer',
    // ':hover': {
     
    //   color: 'red',
    // },
  }),
  option: (base, state) => ({
    ...base,
    backgroundColor: state.isFocused ? '#eef2ff' : 'white', // highlight option on hover
    color: '#111827',
    fontWeight: '500',
    padding: '10px 12px',
    cursor: 'pointer',
  }),
  placeholder: (base) => ({
    ...base,
    color: '#9ca3af',
    fontWeight: '500',
  }),
}}

      formatCreateLabel={(inputValue) => `Create "${inputValue}"`}
    />
  )}
/>

          </div>


  <div className='w-full flex items-center gap-10 '>
                                {/* priority*/}
                                <div className='w-1/2 '>
                                    <label htmlFor="phone" className=" text-gray-500 block mb-1 font-medium ">Priority</label>
                                    <select {...register("priority", { required: "Priority is required" })} className="w-full px-4 py-2 border rounded-md bg-gray-100">
                                          <option value="">Select...</option>
                                        <option>HIGH</option>
                                        <option>MEDIUM</option>
                                        <option>LOW</option>
                                    </select>
                                    {errors.priority && (
                                        <p className="text-red-500 text-sm mt-1">{errors.priority.message}</p>
                                    )}
                                </div>
                                {/* status*/}
                                <div className='w-1/2'>
                                    <label htmlFor="phone" className="  block mb-1 font-medium text-gray-500">Status</label>
                                    <select {...register("status", { required: "status is required" })} className="w-full px-4 py-2 border rounded-md bg-gray-100">
                                     <option value="">Select...</option>
                                        <option>ACTIVE</option>
                                        <option>INACTIVE</option>
                                        <option>PENDING</option>
                                            <option>CONVERTED</option>
                                    </select>
                                    {errors.status && (
                                        <p className="text-red-500 text-sm mt-1">{errors.status.message}</p>
                                    )}
                                </div>
                            </div>

                            {/* for notes */}
                            <div>
          <label htmlFor='note' className=' block mb-1 font-medium text-gray-500'>Note</label> 
                             <input id="note" type='text' {...register("note", {required:"note is required"}) }   placeholder="Write your note"
                                    className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
                            </div>
                            {errors.note && (
                                 <p className="text-red-500 text-sm mt-1">{errors.note.message}</p>
                            )}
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
