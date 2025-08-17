import React, { useState } from 'react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

const DateRangeSelector = ({ onRangeChange }) => {
  const [selectedRange, setSelectedRange] = useState('');
  const [customRange, setCustomRange] = useState({
    from: '',
    to: new Date().toISOString().split("T")[0],
  });

  const handlePresetChange = (value) => {
    setSelectedRange(value);
    setCustomRange({ from: '', to: new Date().toISOString().split("T")[0] });

    let rangeType;
    if(value === 'yesterday') rangeType = 'yesterday'
    if (value === '7') rangeType = '7days';
    if (value === '15') rangeType = '15days'; // you’ll need to handle this in chartFiltered_data if you want 15 days
    if (value === '30') rangeType = '30days';

    onRangeChange({ rangeType });
  };

  const handleCustomChange = (field, value) => {
    const updated = { ...customRange, [field]: value };
    setCustomRange(updated);
    setSelectedRange('');

    if (updated.from && updated.to) {
      onRangeChange({
        rangeType: 'custom',
        startDate: updated.from,
        endDate: updated.to
      });
    }
  };

  const options = [
     { label: "Today", value: "today" },
  { label: "Yesterday", value: "yesterday" },
  { label: "Last 7", value: "7" },
  { label: "Last 15", value: "15" },
  { label: "Last 30", value: "30" },
];

  return (
    <div className="rounded flex lg:items-center mt-3 justify-between space-x-2 text-sm px-2 ">   
      {/* Quick Range */}
   <Select value={selectedRange} onValueChange={handlePresetChange}>
  <SelectTrigger className="lg:w-[125px] lg:text-lg text-black bg-white ">
    <SelectValue placeholder="Range" className="text-black" />
  </SelectTrigger>
  <SelectContent>
    {options.map((option) => (
      <SelectItem key={option.value} value={option.value}>
        {option.label}
      </SelectItem>
    ))}
  </SelectContent>
</Select>

      <div className='flex flex-col lg:flex-row items-start justify-between  gap-2'>
        {/* From Date */}
        <input
          type="date"
          className="bg-white text-black lg:text-lg rounded-sm  lg:px-2 py-1 border-1"
          value={customRange.from}
          onChange={(e) => handleCustomChange('from', e.target.value)}
        />

        {/* To Date */}
        <input
          type="date"
          className="bg-white text-black lg:text-lg rounded-md lg:px-2 py-1 border-1"
          value={customRange.to}
          onChange={(e) => handleCustomChange('to', e.target.value)}
        />
      </div>
    </div>
  );
};

export default DateRangeSelector;
