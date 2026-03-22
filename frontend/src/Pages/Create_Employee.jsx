import React from "react"
import { useForm, Controller } from "react-hook-form"
import { toast } from "react-toastify"
import { useDispatch } from "react-redux"
import { LoaderCircle, X } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { createUserEmployee } from "../redux/features/userSlice"
import PhoneInput from "react-phone-input-2"
import "react-phone-input-2/lib/style.css"

import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import { Card } from "@/components/ui/card"

const Create_Employee = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const [loading, setLoading] = React.useState(false)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
    control
  } = useForm({
    defaultValues: {
      phone: "", name: "", email: "", role: "", password: "", status: "", gender: "", address: ""
    }
  })

  const onSubmit = async (employeeData) => {
    setLoading(true)
    console.log(employeeData)

    
    const res = await dispatch(createUserEmployee(employeeData))
    if (createUserEmployee.fulfilled.match(res)) {
      console.log(res)
      toast.success(res.payload?.result.message)
    } else {
      toast.error(res.payload?.result.message)
    }
    setLoading(false)
    navigate("/manage_user")
  }

  return (
    <div className="flex items-center justify-center min-h-screen bg-white p-4">
      <Card className="w-full max-w-2xl bg-white rounded-lg shadow-md p-6 sm:p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl sm:text-2xl font-semibold text-gray-800">Create User</h1>
          <Button
            variant="secondary"
            size="icon"
            onClick={() => navigate(-1)}
            className="bg-gray-100 hover:bg-gray-200 cursor-pointer"
          >
            <X className="h-4 w-4 text-gray-800" />
          </Button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* Name */}
          <div>
            <Label htmlFor="name" className="text-gray-700">User Name</Label>
            <Input
              id="name"
              placeholder="Enter your name"
              className="bg-gray-100 mt-1"
              {...register("name", { required: "Name is required" })}
            />
            {errors.name && (
              <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="email" className="text-gray-700">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="Enter email"
              className="bg-gray-100 mt-1"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[\w-]+@([\w-]+\.)+[\w-]{2,4}$/,
                  message: "Enter a valid email",
                },
              })}
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            {/* Role */}
            <div className="w-full sm:w-1/2">
              <Label htmlFor="role" className="text-gray-700">Role</Label>
              <Controller
                name="role"
                control={control}
                rules={{ required: "Role is required" }}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger className="mt-1 bg-gray-100 w-full mb-1">
                      <SelectValue placeholder="Select role" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MANAGER">MANAGER</SelectItem>
                      <SelectItem value="EMPLOYEE">EMPLOYEE</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />

              {errors.role && (
                <p className="text-red-500 text-sm mt-1">{errors.role.message}</p>
              )}
            </div>

            {/* Password */}
            <div className="w-full sm:w-1/2">
              <Label htmlFor="password" className="text-gray-700">Password</Label>
              <Input
                id="password"
                type="text"
                placeholder="Enter password"
                className="bg-gray-100 mt-1"
                {...register("password", { required: "Password is required" })}
              />
              {errors.password && (
                <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            {/* Status */}
            <div className="w-full sm:w-1/2">
              <Label htmlFor="status" className="text-gray-700 ">Status</Label>
              <Select onValueChange={(val) => setValue("status", val)}>
                <SelectTrigger className="bg-gray-100 mt-1 w-full">
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ACTIVE">ACTIVE</SelectItem>
                  <SelectItem value="INACTIVE">INACTIVE</SelectItem>
                </SelectContent>
              </Select>
              {errors.status && (
                <p className="text-red-500 text-sm mt-1">{errors.status.message}</p>
              )}
            </div>

            {/* Phone */}
            <div className="w-full sm:w-1/2">
              <Label htmlFor="phone" className="text-gray-700 mb-1">Phone No</Label>
              <Controller
                name="phone"
                control={control}
                rules={{ required: "phone no is required" }}
                render={({ field }) => {

                  return (<PhoneInput
                    country="in"
                    value={field.value}
                    onChange={(value, country) => {
                      field.onChange(value);          // digits only
                      setValue("isoCountry", country.countryCode.toUpperCase());
                    }}
                    inputStyle={{ width: "100%" }}
                  />)

                }}
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-5">
            {/* Gender */}
            <div className="w-full sm:w-1/2">
              <Label htmlFor="gender" className="text-gray-700">Gender</Label>
              <Select onValueChange={(val) => setValue("gender", val)}>
                <SelectTrigger className="bg-gray-100 mt-1 w-full">
                  <SelectValue placeholder="Select..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="MALE">Male</SelectItem>
                  <SelectItem value="FEMALE">Female</SelectItem>
                  {/* <SelectItem value="others">Others</SelectItem> */}
                </SelectContent>
              </Select>
              {errors.gender && (
                <p className="text-red-500 text-sm mt-1">{errors.gender.message}</p>
              )}
            </div>

            {/* Address */}
            <div className="w-full sm:w-1/2">
              <Label htmlFor="address" className="text-gray-700">Address</Label>
              <Input
                id="address"
                placeholder="Enter your address"
                className="bg-gray-100 mt-1"
                {...register("address", { required: "Address is required" })}
              />
              {errors.address && (
                <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
              )}
            </div>
          </div>

          {/* Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10">
            <Button
              type="button"
              variant="outline"
              className="w-full sm:w-auto text-red-600 border-red-300 hover:bg-red-300 px-10 py-4"
              onClick={() => reset()}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="w-full sm:w-auto bg-blue-600 hover:bg-purple-700 text-white font-semibold px-10 py-4"
            >
              {loading ? <LoaderCircle className="animate-spin" /> : "Submit"}
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}

export default Create_Employee
