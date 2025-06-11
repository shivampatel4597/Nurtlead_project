import React from 'react'
import { FileDown, X } from 'lucide-react';
import { useRef } from 'react';
import { useState } from 'react';
import { csvUpload } from '../redux/features/leadSlice';
import { useDispatch } from 'react-redux';
import { fetchLeads } from '../redux/features/leadSlice';
const CSV_FILE = ({setShowImportBox}) => {
    const dispatch = useDispatch()
    const fileInputRef = useRef(null)
    const [file, setFile] = useState(null)
  const  handleInputCLick = ()=>{
    if(fileInputRef.current){
      fileInputRef.current.value = null
    }
        fileInputRef.current.click()
    }
  const  handleChange =(e)=>{
        setFile(e.target.files[0])
    }

    const handleClose = ()=>{
   setShowImportBox(false)
    }

    const handleSubmit = async (e)=>{
       e.preventDefault()
       console.log(file)

       try{
           await dispatch(csvUpload(file)).unwrap()
           await dispatch(fetchLeads()).unwrap()
                 fileInputRef.current.value = ""
       setShowImportBox(false)
 
       } catch(err){
        console.log(err)
       }

 
    
    }
  return (
<>
<div className="absolute top-[45px] right-[30px] bg-white border border-gray-300 rounded-md p-4 shadow-lg w-64 z-50">
          <form onSubmit={handleSubmit}>
         
            <label className="block mb-2 font-semibold" htmlFor="fileInput">
              Choose file:
            </label>
            <input
              type="file"
              id="fileInput"
              ref={fileInputRef}
              onChange={handleChange}
              className="hidden"
           
            />
<div  onClick={handleInputCLick} className='flex flex-col items-center justify-center p-4 border-2 border-gray-300 rounded-md'>
   <button type='button' onClick={handleInputCLick}>
                <FileDown/>
            </button>
              {file ? (
          <p className="text-gray-700 truncate text-xs">{file.name}</p>
        ) : (
          <p className="text-gray-400">No file chosen</p>
        )}
</div>
          
            <div className="flex justify-end space-x-2 mt-2">
              <button
                type="button"
                onClick={handleClose}
                className="px-3 py-1 rounded-md border font-bold text-white bg-red-500 border-gray-400 hover:bg-red-600"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-1 font-bold rounded-md bg-blue-500 text-white hover:bg-blue-600"
              >
                Submit
              </button>
            </div>
          </form>
        </div>

</>
  )
}

export default CSV_FILE