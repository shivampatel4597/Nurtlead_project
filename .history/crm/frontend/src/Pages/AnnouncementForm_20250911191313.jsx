import { useForm, Controller } from "react-hook-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Button } from "@/components/ui/button"
import { CalendarIcon } from "lucide-react"
import { format } from "date-fns"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useDispatch } from "react-redux"
import { sendAnnouncement } from "../redux/features/AnnouncementSlice"
import { toast } from "react-toastify"

export default function AnnouncementForm() {
  const dispatch = useDispatch()
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {
      title: "",
      type: "",
      description: "", // 👈 match backend schema
    },
  })

  const onSubmit = async (data) => {
    try {
      const result = await dispatch(sendAnnouncement({ announceData: data }))

      if (sendAnnouncement.fulfilled.match(result)) {
        toast.success(result.payload.message || "Announcement published!")
        reset()
      } else {
        toast.error(result.payload?.message || "Something went wrong.")
      }
    } catch (err) {
      toast.error("Something went wrong")
    }
  }

  return (
    <div className="p-6 min-h-screen">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Left: Create Announcement */}
        <Card className="border border-gray-200 shadow-md">
          <CardHeader>
            <CardTitle>Create New Announcement</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              {/* Title */}
              <div className="space-y-2">
                <Label>Title *</Label>
                <Controller
                  name="title"
                  control={control}
                  render={({ field }) => (
                    <Input placeholder="Enter announcement title..." {...field} />
                  )}
                />
              </div>

              {/* Type */}
              <div className="space-y-2">
                <Label>Type *</Label>
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="w-full text-base shadow-md cursor-pointer">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="updates">Feature Updates</SelectItem>
                        <SelectItem value="offer/discount">Offers/Discount</SelectItem>
                        <SelectItem value="referral">Referral</SelectItem>
                        <SelectItem value="downtime">Downtime/Maintenance</SelectItem>
                        <SelectItem value="greetings">Greetings</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>
  {/* Type */}
              <div className="space-y-2">
                <Label>Calender *</Label>
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="w-full text-base shadow-md cursor-pointer">
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="updates">Feature Updates</SelectItem>
                        <SelectItem value="offer/discount">Offers/Discount</SelectItem>
                        <SelectItem value="referral">Referral</SelectItem>
                        <SelectItem value="downtime">Downtime/Maintenance</SelectItem>
                        <SelectItem value="greetings">Greetings</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              {/* Description */}
              <div className="space-y-2">
                <Label>Description *</Label>
                <Controller
                  name="description"
                  control={control}
                  render={({ field }) => (
                    <Textarea
                      placeholder="Write your announcement description here..."
                      rows={4}
                      {...field}
                    />
                  )}
                />
              </div>

              <Button type="submit" className="w-full">
                Publish Announcement
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Right: Recent Announcements (Static for now) */}
        <Card className="border border-gray-200 shadow-md">
          <CardHeader>
            <CardTitle>Recent Announcements</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 border-l-4 border-green-500 bg-green-50 rounded">
              <h3 className="font-semibold text-green-800">Welcome to the New System!</h3>
              <p className="text-sm text-gray-600">
                We're excited to introduce our new announcement system. This platform will help us
                communicate important updates, news, and information to all team members efficiently.
              </p>
            </div>
            <div className="p-4 border-l-4 border-yellow-500 bg-yellow-50 rounded">
              <h3 className="font-semibold text-yellow-800">Maintenance Window Scheduled</h3>
              <p className="text-sm text-gray-600">
                Please note that we have scheduled maintenance for this weekend. Expect some
                downtime.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
