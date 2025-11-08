import React, { useState } from 'react'
import { Input } from "@/components/ui/input";
import {Button} from "@/components/ui/button"
import { X } from 'lucide-react';
import { useNavigate } from "react-router-dom";
import { createWorkflow } from '../../redux/features/Workflow_Slice';
import { createManual_LeadCategory } from '../../redux/features/Manual_lead_slice';
import { useDispatch } from 'react-redux';
const CreateWorkflow_form = ({showWorkflowForm, setShowWorkflowForm, formName}) => {
    const navigate = useNavigate();
const dispatch = useDispatch()
    const [title, setTitle] = useState("")
  
    const handleSubmit = (e)=>{
        e.preventDefault()
      if(formName == "Workflow Name"){
  dispatch(createWorkflow(title))
        setShowWorkflowForm(false)
      }else{
        dispatch(createManual_LeadCategory(title))
        setShowWorkflowForm(false)
      }
      
    }
  return (  

 <div className={`fixed top-0 right-0 h-full w-full bg-white/20 backdrop-blur-md  shadow-md overflow-y-auto text-white p-6 transform ${showWorkflowForm ? 'translate-x-0' : 'translate-x-full'} transition-transform duration-300 ease-in-out z-50`}>
   <div className="flex items-center h-full justify-center  ">
      <form
        onSubmit={handleSubmit}
        className="w-full h-64 max-w-md flex flex-col gap-4 bg-white p-6 rounded-lg shadow-md  shadow-blue-100"
      >
        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold text-black">{formName} </h1>
          <Button   type="button" onClick={()=>  setShowWorkflowForm(false)}  size="sm" className=" bg-blue-600 hover:bg-blue-400 cursor-pointer rounded-full">
            <X className="w-4 h-4 " />
          </Button>
        </div>

        {/* Input */}
        <Input
          type="text"
          placeholder="Enter workflow name..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-5 text-gray-400"
        />

        {/* Submit button */}
        <Button type="submit" className="self-center bg-blue-600 hover:bg-blue-400 cursor-pointer mt-10 w-22">
          Save
        </Button>
      </form>
    </div>
    </div>


  )
}

export default CreateWorkflow_form