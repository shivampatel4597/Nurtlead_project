import { useForm, Controller } from "react-hook-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

export default function AnnouncementForm() {
  const { control, handleSubmit } = useForm({
    defaultValues: {
      title: "",
      type: "Info",
      priority: "Medium",
      content: "",
    },
  })

  const onSubmit = (data) => {
    console.log("Form Data:", data)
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
                  render={({ field }) => <Input placeholder="Enter announcement title..." {...field} />}
                />
              </div>

              {/* Type */}
              <div className="space-y-2">
                {/* <Label className="text-black">Type</Label> */}
                <Controller
                  name="type"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger className="w-[150px]  text-base shadow-md cursor-pointer">
                        <SelectValue placeholder="Select type" className="bg-red-400"/>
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

              {/* Priority */}
              <div className="space-y-2">
                <Label>Priority</Label>
                <Controller
                  name="priority"
                  control={control}
                  render={({ field }) => (
                    <Select onValueChange={field.onChange} value={field.value}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Low">Low</SelectItem>
                        <SelectItem value="Medium">Medium</SelectItem>
                        <SelectItem value="High">High</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
              </div>

              {/* Content */}
              <div className="space-y-2">
                <Label>Content *</Label>
                <Controller
                  name="content"
                  control={control}
                  render={({ field }) => (
                    <Textarea placeholder="Write your announcement content here..." rows={4} {...field} />
                  )}
                />
              </div>

              <Button type="submit" className="w-full">
                Publish Announcement
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Right: Recent Announcements */}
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
                Please note that we have scheduled maintenance for this weekend. Expect some downtime.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
