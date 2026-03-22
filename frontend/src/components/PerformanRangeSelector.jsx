"use client"

import React, { useState } from "react"
import { ChevronDownIcon } from "lucide-react"
import { format } from "date-fns";
import { useSelector, useDispatch } from "react-redux"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import { Label } from "@/components/ui/label"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"


export default function PerformanRangeSelector({name,  onRangeChange }) {

  const userInfo = useSelector((state) => state.auth.user);

  // console.log(userInfo)
  const [selectedRange, setSelectedRange] = useState("")
  const [customRange, setCustomRange] = useState({
    from: null,
    to: new Date(),
  })
  const [openPopover, setOpenPopover] = useState(null) // "from" or "to" or null

  const options = [
    {label:"All Time", value:"allTime"},
    { label: "Today", value: "today" },
    { label: "Yesterday", value: "yesterday" },
    { label: "Last 7", value: "7days" },
    { label: "Last 15", value: "15days" },
    { label: "Last 30", value: "30days" },  
  ]

  const handlePresetChange = (value) => {
    setSelectedRange(value)    
    setCustomRange({ from: null, to: new Date() })

    let rangeType = value


    onRangeChange(name, { rangeType })
  }

  const handleCustomDateChange = (field, date) => {
    const updated = { ...customRange, [field]: date }
  
    setCustomRange(updated)
    setSelectedRange("")

    if (updated.from && updated.to) {
      onRangeChange(name, {
        rangeType: "custom",
        startDate: format(updated.from, "yyyy-MM-dd"),
        endDate: format(updated.to, "yyyy-MM-dd"),
      })
    }
  }

  return (
    <div className="rounded flex lg:items-center gap-9 mt-3 justify-end space-x-2 text-sm px-2  ">
      {/* Quick Range Dropdown */}
   <Select value={selectedRange} onValueChange={handlePresetChange}>
  {/* ===== TRIGGER ===== */}
  <SelectTrigger

      className="
    lg:w-[125px] lg:text-lg
    bg-red-500
    shadow-md shadow-gray-400
    border-0 rounded-md px-3 py-2
    text-white
    [&_svg]:!text-white
    [&_svg]:opacity-100
    [&_span]:text-white
    focus:ring-0 focus:ring-offset-0
  "


    
  >
    <SelectValue
      placeholder="Range"
      className="text-white placeholder:text-white/70"
    />
  </SelectTrigger>

  {/* ===== CONTENT ===== */}    
  <SelectContent className="bg-white border shadow-lg">
    {options.map((option) => (
      <SelectItem
        key={option.value}
        value={option.value}
        className="
          cursor-pointer
           focus:bg-blue-400 focus:text-white
          data-[highlighted]:bg-red-400
          text-gray-800 py-2 px-4
        "
      >
        {option.label}
      </SelectItem>
    ))}
  </SelectContent>
</Select>

      {/* Custom Date Pickers */}
      <div className="flex flex-col lg:flex-row gap-2 ">
        {/* From Date */}
        <div className="flex flex-col gap-1">

          <Popover
            open={openPopover === "from"}
            onOpenChange={(open) => setOpenPopover(open ? "from" : null)}
          >
            <PopoverTrigger asChild>
              <Button
               variant="ghost"
                className="w-30 justify-between font-normal  text-white bg-blue-700 shadow-md shadow-gray-400 cursor-pointer"
              >
                {customRange.from
                  ? customRange.from.toLocaleDateString()
                  : "Start date"}
                <ChevronDownIcon />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto overflow-hidden p-0" align="start">
              <Calendar
                mode="single"
                selected={customRange.from}
                captionLayout="dropdown"

                  disabled={(date) =>
    date < new Date(userInfo.createdAt) || date > new Date()
  }
                onSelect={(date) => {
                  handleCustomDateChange("from", date)
                  setOpenPopover(null)
                }}
              />
            </PopoverContent>
          </Popover>
        </div>

        {/* To Date */}
        <div className="flex flex-col gap-1">
        
          <Popover
            open={openPopover === "to"}
            onOpenChange={(open) => setOpenPopover(open ? "to" : null)}
          >
            <PopoverTrigger asChild>
              <Button
                variant="outline"
                className="w-30 justify-between font-normal bg-white text-black shadow-md shadow-gray-400"
              >
                {customRange.to
                  ? customRange.to.toLocaleDateString()
                  : "End date"}
                <ChevronDownIcon />
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto overflow-hidden p-0" align="start">
              <Calendar
                mode="single"
                selected={customRange.to}
                captionLayout="dropdown"
                disabled={(date)=> date < new Date(customRange.from) || date > new Date()}
                onSelect={(date) => {
                  handleCustomDateChange("to", date)
                  setOpenPopover(null)
                }}
              />
            </PopoverContent>
          </Popover>
        </div>
      </div>
    </div>
  )
}
