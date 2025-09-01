import React, { useEffect, useState } from "react";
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
import { useForm } from "react-hook-form";
import { Country, State, City } from 'country-state-city';

export default function ProfileEdit() {
  const user = {
    name: "Shivam",
    city: "sf",
    country: "US",
    state: "CA",
    phone: "9876543210",
    address: "123 Street, Rewa",
    postal: "486001"
  };

  const { register, handleSubmit, setValue, watch } = useForm({ defaultValues: user });

  const country = watch("country");
  const state = watch("state");
  const city = watch("city");

  const [countryList, setCountryList] = useState([]);
  const [stateList, setStateList] = useState([]);
  const [cityList, setCityList] = useState([]);


  useEffect(() => {
    setCountryList(Country.getAllCountries());
  }, []);

  useEffect(() => {
    if (country) {
      const states = State.getStatesOfCountry(country);
      setStateList(states);
      setValue("state", ""); // clear previous
      setCityList([]);
      setValue("city", "");
    }
  }, [country]);

  useEffect(() => {
    if (state && country) {
      const cities = City.getCitiesOfState(country, state);
      console.log(cities)
      setCityList(cities);
      setValue("city", ""); // clear previous
    }
  }, [state]);

  const handleSubmitFn = (data) => {

    const country = Country.getCountryByCode(data.country)
    const state = State.getStateByCodeAndCountry(data.state, data.country)

    console.log("Form submitted:", {...data, country:country?.name, state:state?.name});
  };

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Profile</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(handleSubmitFn)}>
          {/* Profile Picture */}
          <div className="flex items-center gap-4 mt-4">
            <div className="w-20 h-20 border rounded-md flex items-center justify-center bg-gray-50">
           <Input type="file"/>
            </div>
            <div>
              <Button variant="destructive">Upload File</Button>
              <p className="text-xs text-gray-500 mt-1">JPG, GIF or PNG. Max size of 800K</p>
            </div>
          </div>

          {/* Name & Phone */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
            <div>
              <Label className="mb-2"  htmlFor="name">Full Name *</Label>
              <Input {...register("name")} id="name" placeholder="Enter full name" />
            </div>
            <div>
              <Label className="mb-2"  htmlFor="phone">Phone Number *</Label>
              <Input {...register("phone")} id="phone" placeholder="Enter phone number" />
            </div>
          </div>

          {/* Address */}
          <div className="mt-8">
            <div className="mt-4">
              <Label className="mb-2"  htmlFor="address">Address</Label>
              <Textarea {...register("address")} id="address" placeholder="Enter address" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
              {/* Country */}
              <div>
                <Label className="mb-2"  htmlFor="country">Country</Label>
                <Select onValueChange={(val) => setValue("country", val)} value={country || ""}>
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
                <Label className="mb-2"  htmlFor="state">State</Label>
                <Select onValueChange={(val) => setValue("state", val)} value={state || ""}>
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

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
              {/* City */}
              <div>
                <Label className="mb-2"  htmlFor="city">City</Label>
                <Select onValueChange={(val) => setValue("city", val)} value={city || ""}>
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

              {/* Postal */}
              <div>
                <Label htmlFor="postal" className="mb-2" >Postal Code</Label>
                <Input {...register("postal")} id="postal" placeholder="Enter postal code" />
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3 mt-8">
            <Button variant="outline">Cancel</Button>
            <Button type="submit" variant="destructive">Save Changes</Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
