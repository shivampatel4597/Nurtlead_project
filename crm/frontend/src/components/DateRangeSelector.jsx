import React, { useState } from 'react';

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

  return (
    <div className="rounded flex items-start mt-3 justify-between space-x-2 text-sm px-2">   
      {/* Quick Range */}
      <select   
        className="px-2 py-1 text-white bg-[#161627] inset-shadow-sm inset-shadow-indigo-500"     
        value={selectedRange}
        onChange={(e) => handlePresetChange(e.target.value)}
      >
        <option value="">Select Range</option>
         <option value="yesterday">Yesterday</option>
        <option value="7">Last 7</option>
        <option value="15">Last 15</option>
        <option value="30">Last 30</option>
      </select>

      <div>
        {/* From Date */}
        <input
          type="date"
          className="bg-[#161627] text-white px-2 py-1 inset-shadow-sm inset-shadow-indigo-500"
          value={customRange.from}
          onChange={(e) => handleCustomChange('from', e.target.value)}
        />

        {/* To Date */}
        <input
          type="date"
          className="bg-[#161627] text-white px-2 py-1 inset-shadow-sm inset-shadow-indigo-500"
          value={customRange.to}
          onChange={(e) => handleCustomChange('to', e.target.value)}
        />
      </div>
    </div>
  );
};

export default DateRangeSelector;
