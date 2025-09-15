import { useForm, Controller } from "react-hook-form"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { useSelector } from "react-redux"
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
import { useNavigate } from "react-router-dom"

export default function AnnouncementForm() {
    const { announcements } = useSelector((state) => state.announcement);
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { control, handleSubmit, reset } = useForm({
    defaultValues: {  
      title: "",
      type: "",
      description: "", // 👈 match backend schema
    },
  })

  const onSubmit = async (data) => {
    console.log(data)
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
  <Label>Expiry Date *</Label>
  <Controller
    name="expiresAt"
    control={control}
    render={({ field }) => (
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant={"outline"}
            className={`w-full justify-start text-left font-normal shadow-md ${
              !field.value && "text-muted-foreground"
            }`}
          >
            {field.value ? (
              format(field.value, "PPP") // Pretty date format
            ) : (
              <span>Select date</span>
            )}
            <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0">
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
        <Card className="border border-gray-200 shadow-md min-h-screen overflow-y-scroll">
          <CardHeader>
            <CardTitle>Recent Announcements</CardTitle>
          </CardHeader>

          {announcements&&announcements.slice(0,5).map((announcement, )=>(
              <CardContent className="space-y-4">
            <div className="p-4 border-l-4 border-green-500 bg-green-50 rounded">
              <h3 className="font-semibold text-green-800">{announcement.title}</h3>
              <p className="text-sm text-gray-600">
                {announcement.description}
              </p>
                  <div className="mt-2">
                              <span className="italic text-gray-600 text-sm">Expiry:</span>
                              
                              <span className="text-sm  text-red-500 ml-2">
                 {format(new Date(announcement.expiresAt), "dd MMMM yyyy")}
              
                              </span>
                            </div>
            </div>
            
        
          </CardContent>
          ))}
        
        </Card>
      </div>
    </div>
  )
}
