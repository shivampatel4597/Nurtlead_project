"use client"

import React, { useState } from "react"
import { ChevronDownIcon } from "lucide-react"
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
  console.log(name)
  const [selectedRange, setSelectedRange] = useState("")
  const [customRange, setCustomRange] = useState({
    from: null,
    to: new Date(),
  })
  const [openPopover, setOpenPopover] = useState(null) // "from" or "to" or null

  const options = [
    { label: "Today", value: "today" },
    { label: "Yesterday", value: "yesterday" },
    { label: "Last 7", value: "7" },
    { label: "Last 15", value: "15" },
    { label: "Last 30", value: "30" },
  ]

  const handlePresetChange = (value) => {
    setSelectedRange(value)
    setCustomRange({ from: null, to: new Date() })

    let rangeType = ""
    if (value === "today") rangeType = "today"
    if (value === "yesterday") rangeType = "yesterday"
    if (value === "7") rangeType = "7days"
    if (value === "15") rangeType = "15days"
    if (value === "30") rangeType = "30days"
  console.log(name, rangeType)
    onRangeChange(name, { rangeType })
  }

  const handleCustomDateChange = (field, date) => {
    const updated = { ...customRange, [field]: date }
    console.log(updated)
    setCustomRange(updated)
    setSelectedRange("")

    if (updated.from && updated.to) {
      onRangeChange(name, {
        rangeType: "custom",
        startDate: updated.from.toISOString().split("T")[0],
        endDate: updated.to.toISOString().split("T")[0],
      })
    }
  }

  return (
    <div className="rounded flex lg:items-center gap-9 mt-3 justify-between space-x-2 text-sm px-2  ">
      {/* Quick Range Dropdown */}
      <Select value={selectedRange} onValueChange={handlePresetChange}>
        <SelectTrigger className="lg:w-[125px] lg:text-lg text-black bg-white shadow-md shadow-gray-400">
          <SelectValue placeholder="Range" />
        </SelectTrigger>
        <SelectContent>
          {options.map((option) => (
            <SelectItem key={option.value} value={option.value}>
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
                variant="outline"
                className="w-30 justify-between font-normal bg-white text-black shadow-md shadow-gray-400"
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
