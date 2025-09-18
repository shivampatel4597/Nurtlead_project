import React, { useState, useEffect } from 'react';
import { CSVLink } from 'react-csv';
import axios from 'axios';
import { X } from 'lucide-react';

const Export_filter = ({ setShowExportFilter, showExportFilter }) => {
  const [status, setStatus] = useState('');
  const [priority, setPriority] = useState('');
  const [fromDate, setFromDate] = useState('');
  const [toDate, setToDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [csvData, setCsvData] = useState([]);
  const [readyToDownload, setReadyToDownload] = useState(false);

  const handleFetchData = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/leads', {
        params: { status, priority, fromDate, toDate },
      });
      setCsvData(response.data);
      setReadyToDownload(true); // now CSVLink can be clicked
      setLoading(false);
    } catch (error) {
      console.error('Error fetching leads:', error);
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-md w-full max-w-md relative">
        <button
          onClick={()=>setShowExportFilter(!showExportFilter)}
          className="absolute top-4 right-4 text-gray-500 bg-red-500 rounded-full hover:text-gray-700 cursor-pointer"
        >
          <X />
        </button>

        <h2 className="text-xl font-semibold mb-4">Export Leads</h2>

        <div className="space-y-4">
          {/* Status */}
          <div>
            <label className="block mb-1 font-medium">Status</label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full px-3 py-2 border rounded-md"
            >
              <option value="">All</option>
              <option value="ACTIVE">ACTIVE</option>
              <option value="INACTIVE">INACTIVE</option>
              <option value="PENDING">PENDING</option>
              <option value="CONVERTED">CONVERTED</option>
            </select>
          </div>

          {/* Priority */}
          <div>
            <label className="block mb-1 font-medium">Priority</label>
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full px-3 py-2 border rounded-md"
            >
              <option value="">All</option>
              <option value="HIGH">HIGH</option>
              <option value="MEDIUM">MEDIUM</option>
              <option value="LOW">LOW</option>
            </select>
          </div>

          {/* Date Range */}
          <div className="flex gap-2">
            <div className="flex-1">
              <label className="block mb-1 font-medium">From</label>
              <input
                type="date"
                value={fromDate}
                onChange={(e) => setFromDate(e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
            <div className="flex-1">
              <label className="block mb-1 font-medium">To</label>
              <input
                type="date"
                value={toDate}
                onChange={(e) => setToDate(e.target.value)}
                className="w-full px-3 py-2 border rounded-md"
              />
            </div>
          </div>

          {/* Export Button */}
          <div className="flex gap-2">
            <button
              onClick={handleFetchData}
              className="flex-1 bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
            >
              {loading ? 'Fetching...' : 'Show Data'}
            </button>

            {readyToDownload && (
              <CSVLink
                data={csvData}
                filename="leads.csv"
                className="flex-1 bg-green-600 text-white py-2 rounded-md hover:bg-green-700 text-center"
              >
                Download CSV
              </CSVLink>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Export_filter;

