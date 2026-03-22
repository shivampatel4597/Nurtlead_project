import React, { useEffect, useState, useRef } from "react";
import { useForm, Controller } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Country, State, City } from "country-state-city";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import PhoneInput from "react-phone-input-2"
import "react-phone-input-2/lib/style.css"

import { parsePhoneNumberFromString } from "libphonenumber-js";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem,
} from "@/components/ui/select";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

import Imageupload from "../components/Imageupload";
import { updateProfile } from "../redux/features/userSlice";

export default function ProfileEdit() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state) => state.auth.user);

  console.log(user)

  const [loading, setLoading] = useState(false);
  const profileImage = useRef(null);

  const { register, handleSubmit, setValue, watch, reset, control, formState: { errors } } = useForm({
    defaultValues: { ...user } || {},
  });

  // form values
  const country = watch("country");
  const state = watch("state");
  const city = watch("city");

  // location lists
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);

  // reset form when auth user updates
  useEffect(() => {
    if (user) {
      console.log(typeof user.phone)
      
      // Parse the phone number and get the full number with country code
      const phoneNumber = parsePhoneNumberFromString(user.phone)
      console.log(phoneNumber)

      // Get the full number without the + sign (e.g., "919876543210")
      const fullPhoneNumber = phoneNumber ? phoneNumber.number.replace(/\+/g, '') : "";
      
      // Get the country code for isoCountry field
      const isoCountry = phoneNumber ? phoneNumber.country : "IN";
      
      reset({ 
        ...user, 
        phone: fullPhoneNumber,
        isoCountry: isoCountry
      })
    }
  }, [user, reset]);

  useEffect(() => {
    setCountryList(Country.getAllCountries());
  }, []);

  useEffect(() => {
    if (country) {
      setStateList(State.getStatesOfCountry(country));
    } else {
      setStateList([]);
    }
  }, [country]);

  useEffect(() => {
    if (country && state) {
      setCityList(City.getCitiesOfState(country, state));
    } else {
      setCityList([]);
    }
  }, [country, state]);

  const handleProfileImage = (file) => {
    profileImage.current = file;
  };

  const handleSubmitFn = async (data) => {
    setLoading(true);
    try {
      const formData = new FormData();

      if (profileImage.current) {
        console.log("profile image current")
        formData.append("profileImage", profileImage.current);
      }

      Object.entries({
        name: data.name,
        phone: data.phone,
        isoCountry: data.isoCountry,
        address: data.address,
        country: data.country,
        state: data.state,
        city: data.city,
        fileId: data.fileId
      }).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          formData.append(key, value);
        }
      });


      // console.log(formData)

      const result = await dispatch(updateProfile(formData));

      if (updateProfile.fulfilled.match(result)) {
        toast.success("Profile updated successfully!");
        navigate("/dashboard");
      } else {
        toast.error(result.payload?.message || "Update failed");
      }
    } catch (err) {
      toast.error("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader className="flex justify-between items-center">
        <CardTitle>Edit Profile</CardTitle>
        <Button
          type="button"
          variant="outline"
          size="sm"
          className="bg-red-500 text-white"
          onClick={() => navigate("/dashboard")}
        >
          Close
        </Button>
      </CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(handleSubmitFn)} className="space-y-6">
          {/* Profile Image */}
          <div className="flex items-center gap-6">
            <Imageupload
              handleProfileImage={handleProfileImage}
              initialImage={user?.imageKitImage}
            />
            <p className="text-sm text-gray-500">Upload profile image</p>
          </div>

          {/* Name & Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="mb-2">Full Name</Label>
              <Input {...register("name")} placeholder="Full name" />
            </div>
            
            {/* Phone Input */}
            <div className='flex-1'>
              <Label className="mb-2">Phone no</Label>
              
              <input type="hidden" {...register("isoCountry")} />

              <Controller
                name="phone"
                control={control}
                rules={{ required: "Phone no is required" }}
                render={({ field }) => (
                  <PhoneInput
                    country="in"
                    value={field.value}
                    onChange={(value, country) => {
                      field.onChange(value);
                      setValue("isoCountry", country.countryCode.toUpperCase());
                    }}
                    inputStyle={{ width: "100%" }}
                  />
                )}
              />
              {errors.phone && (
                <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
              )}
            </div>
          </div>

          {/* Address */}
          <div>
            <Label className="mb-2">Address</Label>
            <Textarea {...register("address")} placeholder="Address" />
          </div>

          {/* Country & State */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="mb-2">Country</Label>
              <Select
                value={country || ""}
                onValueChange={(val) => {
                  setValue("country", val);
                  setValue("state", "");
                  setValue("city", "");
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select Country" />
                </SelectTrigger>
                <SelectContent>
                  {countryList.map((c) => (
                    <SelectItem key={c.isoCode} value={c.isoCode}>
                      {c.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="mb-2">State</Label>
              <Select
                value={state || ""}
                disabled={!country}
                onValueChange={(val) => {
                  setValue("state", val);
                  setValue("city", "");
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select State" />
                </SelectTrigger>
                <SelectContent>
                  {stateList.map((s) => (
                    <SelectItem key={s.isoCode} value={s.isoCode}>
                      {s.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* City */}
          <div>
            <Label className="mb-2">City</Label>
            <Select
              value={city || ""}
              disabled={!state}
              onValueChange={(val) => setValue("city", val)}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Select City" />
              </SelectTrigger>
              <SelectContent>
                {cityList.map((c) => (
                  <SelectItem key={c.name} value={c.name}>
                    {c.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-3">
            <Button
              type="button"
              variant="outline"
              onClick={() => reset(user)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={loading}>
              {loading ? "Saving..." : "Save Profile"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}