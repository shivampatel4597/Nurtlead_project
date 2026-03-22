import React from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { updateLeads } from '../redux/features/leadSlice'
const Editnotes = ({leadId, Initialnote})=>{
    const dispatch = useDispatch()

    console.log(leadId, Initialnote)
  const [isEditing, setIsEditing] = useState(true)
  const [note, setNote] = useState(Initialnote.trim() || "")

 const handleNote = (e)=>{
    if(e.key === "Enter"){
        setIsEditing(false)
        dispatch(updateLeads({id:leadId, update:{note}}))
    }

 }

 return isEditing ? (<input value = {note} onChange={(e)=>setNote(e.target.value)} onKeyDown={handleNote} />) :
          <span onClick={()=> setIsEditing(true)} className='font-bold cursor-pointer w-40 h-14 block overflow-y-auto break-words p-2 '>{note || "Click to add note"}</span>

}


export default Editnotes