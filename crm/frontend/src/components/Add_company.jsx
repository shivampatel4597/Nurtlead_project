import React, { useState, useEffect } from "react";
import { useRef } from "react";
import { useForm, Controller, set } from "react-hook-form";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { registerCompanies, fetchCompanies } from "../redux/features/companySlice";
import { Country, State, City } from "country-state-city";
import Imageupload from "./Imageupload";

import {
  Card,
  CardHeader,
  CardTitle,
  CardContent,
} from "@/components/ui/card";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {Textarea} from "@/components/ui/textarea"
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";

const AddCompany = ({ showRightSide, setShowRightSide }) => {
  const dispatch = useDispatch();
  const { register, handleSubmit, setValue,control,  reset, watch } = useForm();
const profileImage = useRef(null)
 const country = watch('country')
 const state = watch("state")
 const city = watch("city")

   console.log(country, state)

  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);
console.log(countryList)
console.log(stateList)
  useEffect(()=>{
    setCountryList(Country.getAllCountries())
  },[])

  useEffect(()=>{

    if(country){
      console.log(State.getStatesOfCountry(country))
  setStateList(State.getStatesOfCountry(country))
    }
  
  },[country])

  useEffect(()=>{
    if(state && country){
      const cities = City.getCitiesOfState(country, state)
      setCityList(cities)
    }

  }, [state])

  const handleProfileImage = (file)=>{
    console.log(file)
profileImage.current = file
  }

  // fom submit

  const onSubmit = async (data) => {
  if (!profileImage.current) {
    toast.error("Please select a profile image first");
    return;
  }

  const countryObj = Country.getCountryByCode(data.country);
  const stateObj = State.getStateByCodeAndCountry(data.state, data.country);

  const formData = new FormData();
  formData.append("profileImage", profileImage.current);

  // Append all other fields
  Object.entries({
    ...data,
    country: countryObj?.name || data.country,
    state: stateObj?.name || data.state
  }).forEach(([key, value]) => {
    formData.append(key, value);
  });

  // dispatch action
    const result = await dispatch(registerCompanies(formData));

    if (registerCompanies.fulfilled.match(result)) {
      toast.success(result.payload.message);
      dispatch(fetchCompanies());
      setShowRightSide(false);
      reset();
    } else {
      toast.error(result.payload?.message || "Something went wrong.");
    }
};


  return (
    <div
      className={`fixed top-0 right-0 h-full w-full lg:w-1/2 bg-white border-1 overflow-y-auto p-6 transform ${
        showRightSide ? "translate-x-0" : "translate-x-full"
      } transition-transform duration-300 ease-in-out z-50`}
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Add New Company</h2>
        <Button variant="destructive" onClick={() => setShowRightSide(false)}>
          Close
        </Button>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
    <Imageupload handleProfileImage={handleProfileImage}/>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="name" className="mb-2">Name</Label>
            <Input {...register("name")} id="name" placeholder="Enter name" />
          </div>

          <div>
            <Label htmlFor="companyName" className="mb-2">Company Name</Label>
            <Input
              {...register("companyName")}
              id="companyName"
              placeholder="Enter company name"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="userName" className="mb-2">Username</Label>
            <Input
              {...register("userName")}
              id="userName"
              placeholder="Enter username"
            />
          </div>

          <div>
            <Label htmlFor="password" className="mb-2">Password</Label>
            <Input
              {...register("password")}
              type="password"
              id="password"
              placeholder="Enter password"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="email" className="mb-2">Email</Label>
          <Input
            {...register("email")}
            type="email"
            id="email"
            placeholder="Enter email"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <Label htmlFor="website" className="mb-2">Website</Label>
            <Input
              {...register("website")}
              id="website"
              placeholder="Enter website url"
            />
          </div>

          <div>
            <Label htmlFor="phone" className="mb-2">Phone</Label>
            <Input
              {...register("phone", {
                required: "Phone number is required",
                pattern: { value: /^[0-9]+$/, message: "Only numbers allowed" },
              })}
              id="phone"
              placeholder="Enter phone number"
            />
          </div>
        </div>

        <div>
          <Label htmlFor="address" className="mb-2">Address</Label>
          <Textarea
            {...register("address")}
            id="address"
            placeholder="Enter address"
          />
        </div>

{/* for country state city */}
   <div className="grid grid-cols-3 gap-4">
              <div className="">
          <Label className="mb-2">Country</Label>
         
              <Select onValueChange={(val)=>setValue("country", val)} value={country || ''}>
                <SelectTrigger>
                  <SelectValue placeholder="Select country" />
                </SelectTrigger>
                <SelectContent>
                  {countryList&& countryList.map((c)=>(
                <SelectItem key={c.isoCode} value={c.isoCode}>{c.name}</SelectItem>
                  ))}
                
                 
                </SelectContent>
              </Select>
       
  
        </div>

          <div>
            <Label className="mb-2">State</Label>
       
                <Select onValueChange={(val)=>setValue("state", val)} value={state || ""} >
                  <SelectTrigger>
                    <SelectValue placeholder="Select state" />
                  </SelectTrigger>
                  <SelectContent>

             {stateList&& stateList.map((s)=>(
                <SelectItem key={s.isoCode} value={s.isoCode}>{s.name}</SelectItem>
                  ))}
                    
                  </SelectContent>
                </Select>
    
          </div>

          <div>
            <Label className="mb-2">City</Label>
     
                <Select onValueChange={(val)=> setValue("city", val)} value={city || ""}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select city" />
                  </SelectTrigger>
                  <SelectContent>
              
             {cityList&& cityList.map((c)=>(
                <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>
                  ))}
                   
                  </SelectContent>
                </Select>
     
          </div>
        </div>

      
      {/* for plan type */}
        <div className="grid grid-cols-3 gap-4">
              <div>
          <Label className="mb-2">Status</Label>
          <Controller
            name="status"
            control={control}
            render={({ field }) => (
              <Select onValueChange={field.onChange} value={field.value}>
                <SelectTrigger>
                  <SelectValue placeholder="Select status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                  <SelectItem value="suspended">Suspended</SelectItem>
                </SelectContent>
              </Select>
            )}
          />
        </div>

          <div>
            <Label className="mb-2">Plan Type</Label>
            <Controller
              name="plan_type"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select plan type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="monthly">Monthly</SelectItem>
                    <SelectItem value="yearly">Yearly</SelectItem>
                    <SelectItem value="quarterly">Quarterly</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>

          <div>
            <Label className="mb-2">Plan</Label>
            <Controller
              name="plan"
              control={control}
              render={({ field }) => (
                <Select onValueChange={field.onChange} value={field.value}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select plan" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="free">Free</SelectItem>
                    <SelectItem value="pro">Pro</SelectItem>
                    <SelectItem value="enterprise">Enterprise</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
          </div>
        </div>

        <div className="flex justify-end gap-4 pt-4">
          <Button variant="destructive" type="button" onClick={() => reset()}>
            Cancel
          </Button>
          <Button type="submit">Save Company</Button>
        </div>
      </form>
    </div>
  );
};

export default AddCompany;
