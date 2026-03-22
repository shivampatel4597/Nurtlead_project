import React, { useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import {
  registerCompanies,
  fetchCompanies,
} from "../redux/features/companySlice";
import { Country, State, City } from "country-state-city";
import Imageupload from "./Imageupload";
import { Eye, EyeOff } from "lucide-react"
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import user_default from "../assets/user_default.jpg"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

const AddCompany = ({ showRightSide, setShowRightSide }) => {
  const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = React.useState(false)

  const dispatch = useDispatch();
  const { register, handleSubmit, setValue, control, reset, watch, formState:{errors} } = useForm();

  const profileImage = useRef(null);

  const country = watch("country");
  const state = watch("state");

  const handleProfileImage = (file) => {
    profileImage.current = file;  
  };

  const onSubmit = async (data) => {

     console.log(data)

  setLoading(true); // ⏳ start loader here
 try{
 const formData = new FormData();
   
 
    if( profileImage.current){
        formData.append("profileImage", profileImage.current);
    }
  

    Object.entries({
      ...data,
      country: data.country,
      state: data.state,
    }).forEach(([key, value]) => {
      formData.append(key, value);
    });

     const result = await dispatch(registerCompanies(formData));

    if (registerCompanies.fulfilled.match(result)) {
      toast.success(result.payload.message);
      dispatch(fetchCompanies());
      setShowRightSide(false);
      reset();
    } else {
      toast.error(result.payload?.message || "Something went wrong.");
    }
 }
 catch(error){
    toast.error("Something went wrong.");
 }
 finally {
    setLoading(false); // ✅ stop loader
  }

   

    

   
  };

  return (
    <div
      className={`fixed top-0 right-0 h-full w-full lg:w-1/2 bg-white border-1 overflow-y-auto p-6 transform ${
        showRightSide ? "translate-x-0" : "translate-x-full"
      } transition-transform duration-300 ease-in-out z-50`}
    >
      <div className="flex items-center justify-between mb-6 ">
        <h2 className="text-2xl font-bold">Add New Company</h2>
        <Button variant="destructive" onClick={() => setShowRightSide(false)}>
          Close
        </Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        {/* Profile Image Upload */}
        <Imageupload handleProfileImage={handleProfileImage} />

        {/* Name + Company Name */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name" className="mb-2">
              Name
            </Label>
            <Input {...register("name", {required:"Name is required"})} id="name" placeholder="Enter name" />
            
             {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
              )}
          </div>

          <div>
            <Label htmlFor="companyName" className="mb-2">
              Company Name
            </Label>
            <Input
              {...register("companyName", {required:"Company is required"})}
              id="companyName"
              placeholder="Enter company name"
            />
               {errors.companyName && (
                <p className="text-red-500 text-sm mt-1">{errors.companyName.message}</p>
              )}
          </div>
        </div>

        {/* Username + Password */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="userName" className="mb-2">
              Username
            </Label>
            <Input
              {...register("userName", {required:"Username is required"})}
              id="userName"
              placeholder="Enter username"
            />
               {errors.userName && (
                <p className="text-red-500 text-sm mt-1">{errors.userName.message}</p>
              )}
            
          </div>
    <div className="space-y-2">
      <Label htmlFor="password">Password</Label>
      <div className="relative">
        {/* Password Input */}
        <Input
          {...register("password", { required: "Password is required" })}
          type={showPassword ? "text" : "password"}
          id="password"
          placeholder="Enter your password"
          className="pr-10" // extra padding so text doesn't overlap with icon
        />

        {/* Eye Toggle Button */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="absolute right-2 top-1/2 -translate-y-1/2 h-6 w-6 p-0 text-gray-500 hover:text-gray-700"
          onClick={() => setShowPassword(!showPassword)}
          tabIndex={-1}
        >
          {showPassword ? (
            <Eye className="h-4 w-4" />
          ) : (
            <EyeOff className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Validation Error */}
      {errors.password && (
        <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
      )}
    </div>
        </div>

        {/* Email */}
        <div>
          <Label htmlFor="email" className="mb-2">
            Email
          </Label>
          <Input
            {...register("email",  {
                  required: "Email is required",
                  pattern: {
                    value: /^[\w-]+@([\w-]+\.)+[\w-]{2,4}$/,
                    message: "Enter a valid email"
                  }
                })}
            type="email"
            id="email"
            placeholder="Enter email"
          />
           {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
        </div>

         <div>
    <Label className="mb-2 ">Gender</Label>
    <Controller
      name="gender"
      control={control}
      rules={{ required: "Gender is required" }}
      render={({ field }) => (
        <Select onValueChange={field.onChange} value={field.value}>
          <SelectTrigger  className="w-full text-black">
            <SelectValue  placeholder="Choose gender" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="MALE">MALE</SelectItem>
            <SelectItem value="FEMALE">FEMALE</SelectItem>
        
          </SelectContent>
        </Select>
      )}
    />
    {errors.status && (
      <p className="text-red-500 text-sm mt-1">{errors.status.message}</p>
    )}
  </div>

        {/* Website + Phone */}
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="website" className="mb-2">
              Website
            </Label>
            <Input
              {...register("website", {required:"website is required"})}
              id="website"
              placeholder="Enter website url"
            />
            
             {errors.website && (
                <p className="text-red-500 text-sm mt-1">{errors.website.message}</p>
              )}
          </div>

          <div>
            <Label htmlFor="phone" className="mb-2">
              Phone
            </Label>
            <Input
              {...register("phone", {
                required: "Phone number is required",
                pattern: { value: /^[0-9]+$/, message: "Only numbers allowed" },
              })}
              id="phone"
              placeholder="Enter phone number"
            />

             {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
              )}
          </div>
        </div>

        {/* Address */}
        <div>
          <Label htmlFor="address" className="mb-2">
            Address
          </Label>
          <Textarea
            {...register("address", { required: "Address number is required"})}
            id="address"
            placeholder="Enter address"
          />
            {errors.address && (
                <p className="text-red-500 text-sm mt-1">{errors.address.message}</p>
              )}
        </div>

        {/* Country, State, City */}
        <div className="grid grid-cols-3 gap-4">
          {/* Country */}
          <div>
            <Label className="mb-2">Country</Label>
            <Controller
              name="country"
              control={control}
              rules={{required:"country is required"}}
              render={({ field, fieldState }) => (
                <>
                <Select
                  onValueChange={(val) => {
                    field.onChange(val);
                    setValue("state", "");
                    setValue("city", "");
                  }}
                  value={field.value || ""}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select country" />
                  </SelectTrigger>
                  <SelectContent>
                    {Country.getAllCountries().map((c) => (
                      <SelectItem key={c.isoCode} value={c.isoCode}>
                        {c.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                {fieldState.error && (
        <p className="text-red-500 text-sm">{fieldState.error.message}</p>
      )}
      </>  
              )}
            />
          </div>

          {/* State */}
          <div>
            <Label className="mb-2">State</Label>
            <Controller
              name="state"
              control={control}
              rules={{required:"state is required"}}
              render={({ field, fieldState }) => (
                <>
                     <Select
                  onValueChange={(val) => {
                    field.onChange(val);
                    setValue("city", "");
                  }}
                  value={field.value || ""}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent>
                    {country &&
                      State.getStatesOfCountry(country).map((s) => (
                        <SelectItem key={s.isoCode} value={s.isoCode}>
                          {s.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>
                           {fieldState.error && (
        <p className="text-red-500 text-sm">{fieldState.error.message}</p>
      )}
                </>
           
              )}
            />
          </div>

          {/* City */}
          <div>
            <Label className="mb-2">City</Label>
            <Controller
              name="city"
              control={control}
                 rules={{required:"city is required"}}
              render={({ field, fieldState }) => (
                <>
                   <Select onValueChange={field.onChange} value={field.value || ""}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
                    {country &&
                      state &&
                      City.getCitiesOfState(country, state).map((c) => (
                        <SelectItem key={c.name} value={c.name}>
                          {c.name}
                        </SelectItem>
                      ))}
                  </SelectContent>
                </Select>

                {fieldState.error && (
        <p className="text-red-500 text-sm">{fieldState.error.message}</p>
      )}
                </>
             
              )}
            />
          </div>
        </div>

        {/* Status, Plan Type, Plan */}
       <div className="grid grid-cols-3 gap-4">
  {/* Status */}
  <div>
    <Label className="mb-2">Status</Label>
    <Controller
      name="status"
      control={control}
      rules={{ required: "Status is required" }}
      render={({ field }) => (
        <Select onValueChange={field.onChange} value={field.value}>
          <SelectTrigger>
            <SelectValue placeholder="Select status" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="ACTIVE">Active</SelectItem>
            <SelectItem value="INACTIVE">Inactive</SelectItem>
            <SelectItem value="SUSPENDED">Suspended</SelectItem>
          </SelectContent>
        </Select>
      )}
    />
    {errors.status && (
      <p className="text-red-500 text-sm mt-1">{errors.status.message}</p>
    )}
  </div>

  {/* Plan Type */}
  <div>
    <Label className="mb-2">Plan Type</Label>
    <Controller
      name="plan_type"
      control={control}
      rules={{ required: "Plan type is required" }}
      render={({ field }) => (
        <Select onValueChange={field.onChange} value={field.value}>
          <SelectTrigger>
            <SelectValue placeholder="Select plan type" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="MONTHLY">Monthly</SelectItem>
            <SelectItem value="YEARLY">Yearly</SelectItem>
            <SelectItem value="QUATERLY">Quarterly</SelectItem>
          </SelectContent>
        </Select>
      )}
    />
    {errors.plan_type && (
      <p className="text-red-500 text-sm mt-1">{errors.plan_type.message}</p>
    )}
  </div>

  {/* Plan */}
  <div>
    <Label className="mb-2">Plan</Label>
    <Controller
      name="plan"
      control={control}
      rules={{ required: "Plan is required" }}
      render={({ field }) => (
        <Select onValueChange={field.onChange} value={field.value}>
          <SelectTrigger>
            <SelectValue placeholder="Select plan" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="FREE">Free</SelectItem>
            <SelectItem value="PRO">Pro</SelectItem>
            <SelectItem value="ENTERPRISE">Enterprise</SelectItem>
          </SelectContent>
        </Select>
      )}
    />
    {errors.plan && (
      <p className="text-red-500 text-sm mt-1">{errors.plan.message}</p>
    )}
  </div>
</div>


        {/* Buttons */}
       <Button type="submit" disabled={loading}>
  {loading ? (
    <div className="flex items-center gap-2">
      <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
      Saving...
    </div>
  ) : (
    "Save Company"
  )}
</Button>

      </form>
    </div>
  );
};

export default AddCompany;
