import React, { useEffect, useState, useRef } from "react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Country, State, City } from 'country-state-city';
import { toast } from "react-toastify";
import {useNavigate } from "react-router-dom";
// Assuming these are your UI components from shadcn/ui
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectTrigger,
  SelectValue,
  SelectContent,
  SelectItem
} from "@/components/ui/select";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

// Your custom components and Redux actions
import Imageupload from "../components/Imageupload";
import { updateProfile } from "../redux/features/userSlice";

export default function ProfileEdit() {
    const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate()
  const user = useSelector((state) => state.auth.user);

  const { register, handleSubmit, setValue, watch, reset } = useForm({
    defaultValues: user || {},
  });

  // Watch for changes in country, state, and city fields
  const country = watch("country");
  const state = watch("state");
  const city = watch("city");

  const profileImage = useRef(null);
  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);

// NEW: This effect resets the form once the user data is loaded from Redux
    useEffect(() => {
      if (user) {
        reset(user);
      }
    }, [user, reset]);

  // 1. Populate country list on initial mount
  useEffect(() => {
    setCountryList(Country.getAllCountries());
  }, []);

  // 2. Populate state list when country changes
  useEffect(() => {
    if (country) {
      setStateList(State.getStatesOfCountry(country));
    } else {
      setStateList([]);
    }
  }, [country]);

  // 3. Populate city list when state or country changes
  useEffect(() => {
    if (country && state) {
      setCityList(City.getCitiesOfState(country, state));
    } else {
      setCityList([]);
    }
  }, [country, state]);

  // Handler to get the image file from the child component
  const handleProfileImage = (file) => {
    profileImage.current = file;
  };

  const handleSubmitFn = async (data) => {
    // const countryObj = Country.getCountryByCode(data.country);
    // const stateObj = State.getStateByCodeAndCountry(data.state, data.country);

  setLoading(true); // ⏳ start loader here

    try{
    const formData = new FormData();

    // Append profile image if it exists

   if (profileImage.current) {
    // new image selected
    formData.append("profileImage", profileImage.current);
  } else if (user?.imageKitImage) {
    // no new file → send existing image URL (backend must handle this gracefully)
    formData.append("profileImage", user.imageKitImage);
  }
    // Append all other form fields
    Object.entries({
      ...data,
      country:  data.country, // Send full name or code as fallback
      state:  data.state,     // Send full name or code as fallback
    }).forEach(([key, value]) => {
      // Ensure we don't append null or undefined values
      if (value !== null && value !== undefined) {
        formData.append(key, value);
      }
    });

    // Dispatch the update action
    const result = await dispatch(updateProfile(formData));

    if (updateProfile.fulfilled.match(result)) {
      navigate('/dashboard')
      toast.success(result.payload.message || "Profile updated successfully!");
  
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
    <Card className="max-w-2xl mx-auto">
    <CardHeader className="flex justify-between items-center">
  <CardTitle>Edit Profile</CardTitle>
  <Button 
    type="button" 
    variant="outline" 
    size="sm"
    onClick={() => navigate("/dashboard")} className="bg-red-500 text-white cursor-pointer"
  >
    Close
  </Button>
</CardHeader>

      <CardContent>
        <form onSubmit={handleSubmit(handleSubmitFn)}>
          {/* Profile Picture */}
          <div className="flex items-center gap-6 mb-6">
            <Imageupload handleProfileImage={handleProfileImage} initialImage={user?.imageKit} />
            <p className="text-sm text-gray-500">Upload your new image here.</p>
          </div>

          {/* Name & Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="mb-2" htmlFor="name">Full Name *</Label>
              <Input {...register("name")} id="name" placeholder="Enter full name" />
            </div>
            <div>
              <Label className="mb-2" htmlFor="phone">Phone Number *</Label>
              <Input {...register("phone")} id="phone" placeholder="Enter phone number" />
            </div>
          </div>

          {/* Address Section */}
          <div className="mt-6">
            <Label className="mb-2" htmlFor="address">Address</Label>
            <Textarea {...register("address")} id="address" placeholder="Enter address" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {/* Country */}
            <div>
              <Label className="mb-2" htmlFor="country">Country</Label>
              <Select {...register("country")}
                onValueChange={(val) => {
                  setValue("country", val);
                  setValue("state", ""); // Clear state when country changes
                  setValue("city", "");  // Clear city when country changes
                }}
                value={country || ""}
              >
                <SelectTrigger id="country" className="w-full">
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

            {/* State */}
            <div>
              <Label className="mb-2" htmlFor="state">State</Label>
              <Select
                onValueChange={(val) => {
                  setValue("state", val);
                  setValue("city", ""); // Clear city when state changes
                }}
                value={state || ""}
                disabled={!country} // Disable if no country is selected
              >
                <SelectTrigger id="state" className="w-full">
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

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {/* City */}
            <div>
              <Label className="mb-2" htmlFor="city">City</Label>
              <Select
                onValueChange={(val) => setValue("city", val)}
                value={city || ""}
                disabled={!state} // Disable if no state is selected
              >
                <SelectTrigger id="city" className="w-full">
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
          </div>

          {/* Action Buttons */}
          <div className="flex justify-end gap-3 mt-8">
            <Button type="button" variant="outline" disabled={loading} onClick = {()=> reset(user)}>Cancel</Button>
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
          </div>
        </form>
      </CardContent>
    </Card>
  );
}