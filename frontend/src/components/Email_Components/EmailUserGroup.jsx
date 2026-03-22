import * as React from "react"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

export function EmailUserGroup() {
  return (
    <div className="w-full  flex items-center gap-6">
  <div>
    <Select>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select a user" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Users</SelectLabel>
          <SelectItem value="submissions">Submissions</SelectItem>
          <SelectItem value="customers">Customers</SelectItem>
           <SelectItem value="leads">Leads</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
    </div>
      <div>
    <Select>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select a tag" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Tag Type</SelectLabel>
          <SelectItem value="submissions">Submissions</SelectItem>
          <SelectItem value="customers">Customers</SelectItem>
           <SelectItem value="leads">Leads</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
    </div>
    </div>
  

  )
}
