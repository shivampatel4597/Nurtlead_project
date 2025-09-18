import React from "react"
import { useForm, Controller } from "react-hook-form"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { format } from "date-fns"

const Export_filter = () => {
  const { control, handleSubmit, watch } = useForm({
    defaultValues: {
      fromDate: undefined,
      toDate: undefined,
      status: "all",
    },
  })

  const fromDate = watch("fromDate")
  const toDate = watch("toDate")

  // When user submits form → send filters to backend
  const onSubmit = async (data) => {
    console.log("Filters:", data)

    try {
      const res = await fetch("http://localhost:5000/export", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      })

      // Blob stream → download file
      const blob = await res.blob()
      const url = window.URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = "export.csv"
      a.click()
    } catch (err) {
      console.error("Export failed:", err)
    }
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="flex flex-col gap-4 p-4 border rounded-lg w-fit"
    >
      {/* From Date */}
      <Controller
        name="fromDate"
        control={control}
        render={({ field }) => (
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">
                {field.value ? format(field.value, "PPP") : "From Date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="p-0">
              <Calendar
                mode="single"
                selected={field.value}
                onSelect={field.onChange}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        )}
      />

      {/* To Date */}
      <Controller
        name="toDate"
        control={control}
        render={({ field }) => (
          <Popover>
            <PopoverTrigger asChild>
              <Button variant="outline">
                {field.value ? format(field.value, "PPP") : "To Date"}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="p-0">
              <Calendar
                mode="single"
                selected={field.value}
                onSelect={field.onChange}
                initialFocus
              />
            </PopoverContent>
          </Popover>
        )}
      />

      {/* Example filter dropdown */}
      <Controller
        name="status"
        control={control}
        render={({ field }) => (
          <select {...field} className="border rounded p-2">
            <option value="all">All</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
          </select>
        )}
      />

      <Button type="submit">Export CSV</Button>
    </form>
  )
}

export default Export_filter
