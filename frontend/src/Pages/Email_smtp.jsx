import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Separator } from "@/components/ui/separator"
import { Info, Wrench, Unplug } from "lucide-react"
import React, { useState } from "react"
import { Smtp_form } from "../components/Smtp_form"

const integrations = [
  {
    name: "Amazon SES",
    status: "Connected",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrkaStkwy_jPrJH_5Hz3OPTX3cueLBtRkL3w&s"
  },
  {
    name: "Hostinger SMTP",
    status: "Not Connected",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJSukqZsDeitMQdO6fTXYy9tOJOL1fT5kwBg&s"
  },
  {
    name: "SMTP",
    status: "Not Connected",
    img: "https://cdn-1.webcatalog.io/catalog/smtp-com/smtp-com-icon-filled-256.png?v=1714781742095"
  },
]

export default function Email_smtp() {

  const [open, setOpen] = useState(false)
  const[smtpCategory, setSMTPCategory] = useState("")
  return (
    
    <div className="md:p-15 space-y-4">
      <h2 className="text-xl font-semibold">Email Settings</h2>
      <Separator />
      <Smtp_form open={open} onOpenChange={setOpen} smtpCategory={smtpCategory}/>
      <div className="space-y-3">
        {integrations.map((item, index) => (
          <Card
            key={index} 
            className="w-full flex flex-col md:flex-row p-2 md:p-4 items-center justify-between  rounded-xl shadow-sm border"
          >
            {/* Left side: logo + name + badge */}
            <div className="w-full  md:w-1/2 flex items-center gap-4 ">
              <div className="w-12 h-12 rounded-lg border overflow-hidden flex items-center justify-center bg-white">
                <img 
                  src={item.img} 
                  alt={item.name} 
                  className="w-full h-full object-contain" 
                />
              </div>
              <div>
                <h3 className="font-sm text-sm">{item.name}</h3>
                <Badge 
                  className={item.status === "Connected" 
                    ? "bg-green-100 text-green-700" 
                    : "bg-gray-100 text-gray-700"
                  }
                >
                  {item.status}
                </Badge>
              </div>
            </div>

            {/* Right side: info + button + switch */}
            <div className="w-full   md:w-1/2  flex flex-col md:flex-row items-center justify-between">
                <div className="w-full   flex items-center gap-4">
                    <div className="w-full ">
  <Info size={18} className="text-gray-500" />
                    </div>

<div className="w-full ">


             
                {item.status === "Connected" ? (
                    <>
                                <Button variant="" size="sm" className="bg-gray-100 hover:bg-gray-300 text-black border rounded-md">
            <Wrench/> Connect  
                </Button>
                
                    </>
                    ) : (   <>
                       <Button  onClick={() => {setOpen(true); setSMTPCategory(item.name);}} variant="" size="sm" className="bg-gray-100 hover:bg-gray-300 text-black border rounded-md">
            <Unplug/> View Integration 
                </Button>
                  
                    </>)}
          
</div>

<Switch
  checked={item.status === "Connected"}
  className={
    item.status === "Connected"
      ? "data-[state=checked]:bg-green-500 data-[state=unchecked]:bg-gray-300"
      : "data-[state=checked]:bg-red-500 data-[state=unchecked]:bg-gray-300"
  }
/>
             
                </div>



            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
