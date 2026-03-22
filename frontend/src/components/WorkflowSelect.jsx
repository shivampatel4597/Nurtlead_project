import React from 'react'
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import {
    Command,
    CommandInput,
    CommandEmpty,
    CommandGroup,
    CommandItem,
} from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Workflow } from 'lucide-react';
const WorkflowSelect = ({ options, selected, setSelected }) => {
   
    // console.log(selected)
    const [open, setOpen] = useState(false);
    return (
        <>
            <Popover open={open} onOpenChange={setOpen}>
                <PopoverTrigger asChild>
                    <Button variant="none" className="w-[100%] bg-blue-500 cursor-pointer rounded-sm text-white shadow-md shadow-gray-500">
                        <Workflow size={18} className=" mr-2" />
                        {selected?.name|| "Select Workflows"}
                    </Button>
                </PopoverTrigger>
                <PopoverContent className="w-[200px] h-64  p-0">
                    <Command>
                        <CommandInput placeholder="search" />
                        <CommandEmpty>No options found</CommandEmpty>
                        <CommandGroup className="overflow-y-scroll">
                            {options.map((option) => (
                                <CommandItem
                                className="text-sm"
                                    key={option.id}
                                    onSelect={() => {
                                        setSelected(option);
                                        setOpen(false); // close popover
                                    }}
                                >
                                    {option.name}
                                </CommandItem>
                            ))}
                        </CommandGroup>
                    </Command>
                </PopoverContent>
            </Popover>
        </>
    )
}

export default WorkflowSelect