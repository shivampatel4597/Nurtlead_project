import React, { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import Select from 'react-select'
import CreatableSelect from 'react-select/creatable';

import { useDispatch, useSelector } from 'react-redux';
import { createLeads } from '../redux/features/leadSlice';
import { LoaderCircle, X } from 'lucide-react';
import { data, useNavigate } from 'react-router-dom';
import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { createManualLeads } from '../redux/features/ManualLeadSlice';



const CreateManualLead = () => {

  const { manualLeadCategoryId } = useParams()

  const All_Manualleads = useSelector((state) => state.manuallead.manualleads)
  const manuaLeadCategories = useSelector((state) => state.manualLeadCategory.manuaLeadCategories)
  const filterManual_LeadCategory = manuaLeadCategories?.find((category) => (category.id == Number(manualLeadCategoryId)))

  const columns = filterManual_LeadCategory?.manualLeadsFieldMappingConfig?.fields


  const requirementOptions = useMemo(() => {
    const requirements = All_Manualleads.flatMap(lead => lead.requirements || []);
    const uniqueRequirements = [...new Set(requirements)];
    return uniqueRequirements.map(req => ({ value: req, label: req }));
  }, [All_Manualleads]);

  const [loading, setLoading] = React.useState(false)


  const dispatch = useDispatch()
  const navigate = useNavigate()

 
  const { control,
    register,
    handleSubmit, reset,
    formState: { errors }
  } = useForm();



  const onSubmit = async (leads) => {

    const fields = {}

    columns?.forEach((col) => {
      if (leads[col] !== undefined) {
        fields[col] = leads[col]
        delete leads[col]
      }
    })

    console.log(fields)


    const leadsDetails = {
   payload: {...fields, name:leads.name, email:leads.email, phone:leads.phone},    status: leads.status || null,
      priority: leads.priority || null, requirements: leads.requirements?.map((item) => item.value), manualLeadCategoryId: Number(manualLeadCategoryId)
    }
  console.log(leadsDetails)
    setLoading(true)
    await dispatch(createManualLeads(leadsDetails))
    // you can send `data` to backend here
    setLoading(false)

    navigate('/Leads')
  };

  // if (!columns) {

  //   return (
  //     <div className="flex items-center justify-center min-h-screen">
  //       <span className="dotted_loader"></span>
  //     </div>
  //   );
  // }


  return (
    <div className="flex md:items-center md:justify-center min-h-screen  p-4 ">
      <div className="w-full max-w-2xl   shadow-md border-1 rounded-sm md:flex-row overflow-hidden">

        {/* Left Image Section */}


        {/* Right Form Section */}
        <div className=" w-full p-8">
          <div className='flex  items-center justify-between mb-4'>
            <h1 className="text-2xl font-semibold text-black   ">{filterManual_LeadCategory?.name}</h1>
            <button className='bg-red-500 text-white rounded-sm cursor-pointer' onClick={() => navigate(-1)}><X /></button>

          </div>



          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 ">

<div>
  <label className="block mb-1 font-medium text-gray-500">
    Name
     <span className="text-red-600 ml-1">*</span>
  </label>

  <input
    type="text"
    {...register(
      "name",
      { required: "Name is required" }
    )}
    placeholder="Enter your name"
    className="w-full px-4 py-2 border rounded-md bg-gray-100 
               focus:outline-none focus:ring-2 focus:ring-purple-500"
  />

  {errors.name && (
    <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
  )}
</div>
<div>
  <label className="block mb-1 font-medium text-gray-500">
    Email
     <span className="text-red-600 ml-1">*</span>
  </label>

  <input
    type="text"
    {...register(
      "email",
      { required: "Email is required" }
    )}
    placeholder="Enter your email"
    className="w-full px-4 py-2 border rounded-md bg-gray-100 
               focus:outline-none focus:ring-2 focus:ring-purple-500"
  />

  {errors.email && (
    <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
  )}
</div>


<div>
  <label className="block mb-1 font-medium text-gray-500">
    Phone
     <span className="text-red-600 ml-1">*</span>
  </label>

  <input
    type="text"
    {...register(
      "phone",
      { required: "Phone is required" }
    )}
    placeholder="Enter your Phone no"
    className="w-full px-4 py-2 border rounded-md bg-gray-100 
               focus:outline-none focus:ring-2 focus:ring-purple-500"
  />

  {errors.phone && (
    <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
  )}
</div>




            {
              columns && columns.map((col, index) => {
                // Only these fields are required
                const requiredFields = ['name', 'email', 'phone'];
                const isRequired = requiredFields.includes(col.toLowerCase())
                return (

                  <div key={index} >
                    <label className="block mb-1 font-medium text-gray-500 ">{col.toUpperCase()}
                      {isRequired && <span className="text-red-600 ml-1">*</span>}
                    </label>
                    <input
                      type="text"
                      {...register(`${col}`, isRequired ? { required: `${col} is required` } : {})}
                      placeholder={`Enter your ${col}`}
                      className="w-full  px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    />
                    {errors[col] && (
                      <p className="text-red-500 text-sm mt-1">{errors[col].message}</p>
                    )}
                  </div>

                )
              }

              )
            }


            {/* Requirements */}
            <div className="flex flex-col rounded-lg py-2 px-1  ">
              <label htmlFor="persons" className="text-md text-gray-500 mb-1">Lead Requirements <span className='text-red-600'>*</span></label>
              <Controller
                name="requirements"
                rules={{ required: "requirements are neccessary" }}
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
              {errors.requirements && (
                <p className="text-red-500 text-sm mt-1">{errors.requirements.message}</p>
              )}
            </div>


            <div className='w-full flex items-center gap-10 '>
              {/* priority*/}
              <div className='w-1/2 '>
                <label htmlFor="phone" className=" text-gray-500 block mb-1 font-medium ">Priority</label>
                <select {...register("priority", { required: false })} className="w-full px-4 py-2 border rounded-md bg-gray-100">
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
                <select {...register("status", { required: false })} className="w-full px-4 py-2 border rounded-md bg-gray-100">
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
              <input id="note" type='text' {...register("note", { required: false })} placeholder="Write your note"
                className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500" />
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
                  onClick={() => reset()}

                >
                  Cancel
                </button>
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-purple-700 text-white font-semibold px-10 py-4 rounded-md transition"
                >
                  {loading ? <LoaderCircle className='animate-spin' /> : 'Submit'}
                </button>
              </div>
            </div>

          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateManualLead;
