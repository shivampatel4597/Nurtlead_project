import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { ListChecks } from 'lucide-react';

const SelectColumns = ({ options, selected, setSelected }) => {
  const [open, setOpen] = useState(false);
  // console.log(options)
  // toggle selected column
  const handleToggle = (value) => {
    if (selected.includes(value)) {
      setSelected(selected.filter((v) => v !== value));
    } else {
      setSelected([...selected, value]);
    }
  };

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="none"
          className="w-full  bg-pink-500 cursor-pointer rounded-sm text-white shadow-md shadow-gray-500"
        >
          <ListChecks size={18} className=" mr-2" />
          Display
        </Button>
      </PopoverTrigger>

      <PopoverContent className="w-[220px] p-3">
        <div className="flex flex-col gap-2">
          {options.map((option, index) => (
            <div key={index} className="flex items-center space-x-2">
              <Checkbox
                id={option.value}
                checked={selected.includes(option.value)}
                onCheckedChange={() => handleToggle(option.value)}
              />
              <Label
                htmlFor={option.value}
                className="cursor-pointer text-sm"
              >
                {option.label}
              </Label>
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
};

export default SelectColumns;
