import React from 'react'
import { ImageUp } from 'lucide-react';
import { useRef } from 'react';
import { useState } from 'react';
const Imageupload = ({handleProfileImage}) => {
    const imageInputRef = useRef(null)
       const [file, setFile] = useState(null)
    const handleInput = ()=>{
        if(imageInputRef.current){
            imageInputRef.current.value = null
        }
        imageInputRef.current.click()
    }
    const handleInputTrigger = (e)=>{
setFile(e.target.files[0])
handleProfileImage(e.target.files[0])
console.log(e.target.files[0])
    }
  return (
    <div  className='flex items-center  gap-10'>
<button onClick={handleInput} className='w-20 h-20 bg-gray-200 rounded-full border-1  flex items-center justify-center'>
 {file ? <img src={URL.createObjectURL(file)} className='w-full h-full object-cover rounded-full'/> : <ImageUp color='gray'/>}

</button>
{file && <h1>{file.name}</h1>}
<input onChange={handleInputTrigger} type='file' ref={imageInputRef} className='hidden'/>

    </div>
  )
}

export default Imageupload