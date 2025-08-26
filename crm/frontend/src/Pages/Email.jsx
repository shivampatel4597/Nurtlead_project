import React, { useState } from 'react'
import EmailSidebar from '../components/Email_Components/EmailSidebar'
import ComposeEmail from '../components/Email_Components/ComposeEmail'
import BulkEmailCompose from '../components/Email_Components/BulkEmailCompose'

const Email = () => {
  const[isComposeOpen , setIsComposeOpen] = useState(false)
  const[bulkIsOpen, setBulkIsOpen] = useState(false)
  return (
    <>
<div>
 
    <EmailSidebar isComposeOpen={isComposeOpen} setIsComposeOpen={setIsComposeOpen} bulkIsOpen={bulkIsOpen} setBulkIsOpen={setBulkIsOpen}/>
    <ComposeEmail  isComposeOpen={isComposeOpen} setIsComposeOpen={setIsComposeOpen}/>
    <BulkEmailCompose  bulkIsOpen={bulkIsOpen} setBulkIsOpen={setBulkIsOpen}/>
</div>
    
    </>
  )
}

export default Email