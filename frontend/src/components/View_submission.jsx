import React from 'react';
import { useSelector } from 'react-redux';

const View_submission = ({ showRightSidebar, setShowRightSidebar, selectedUser }) => {


  const submissions = useSelector((state) => state.submission.submissions);

  // Get the selected submission object safely
  const user = submissions?.find(
    (submission) => String(submission.id) === String(selectedUser)
  );

  console.log(user)

  if (!user) return null; // No submission found

  return (
    <div
      className={`fixed top-0 right-0 h-full w-1/2 bg-white border shadow-md overflow-y-auto p-6 transform ${
        showRightSidebar ? 'translate-x-0' : 'translate-x-full'
      } transition-transform duration-300 ease-in-out z-50`}
    >
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl text-black font-bold">User Details</h2>
        <button
          className="bg-blue-500 hover:bg-blue-600 px-3 py-1 rounded text-sm text-white font-medium cursor-pointer"
          onClick={() => setShowRightSidebar(false)}
        >
          Close
        </button>
      </div>

      {/* Row 1: User Payload */}
      {user.payload && Object.keys(user.payload).length > 0 && (
        <div className="grid md:grid-cols-1 gap-6 mb-4">
          {Object.entries(user.payload).map(([key, value]) => (
            <div key={key} className="flex-1 border rounded-lg p-4 shadow-md bg-gray-50">
              <div className="text-lg font-bold text-black mb-1">
                {key.charAt(0).toUpperCase() + key.slice(1).toLowerCase()}
              </div>
              <div className="text-md text-gray-700 font-semibold">{value || "N/A"}</div>
            </div>
          ))}
        </div>
      )}

      {/* Row 2: Lead Requirements */}
     
        <div className="flex flex-col mb-4">
          <div className="flex-1 border rounded-lg p-4 shadow-md bg-gray-50">
            <div className="text-lg font-bold text-black mb-2">Lead Requirements</div>
            <div className="flex flex-wrap gap-2">
              {Array.isArray(user?.requirements) && user.requirements.length > 0 ?
              
              
               (
                user.requirements.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 rounded-full bg-blue-500 text-white font-semibold"
                  >
                        {item}  
                </span>
              ))) :  (  <span className="text-gray-500 italic">
          No requirements available
        </span>)}
            </div>
          </div>
        </div>
      {/* tags */}
          <div className="flex flex-col mb-4">
          <div className="flex-1 border rounded-lg p-4 shadow-md bg-gray-50">
            <div className="text-lg font-bold text-black mb-2">Lead Tags</div>
            <div className="flex flex-wrap gap-2">
              {Array.isArray(user?.tag) && user.tag.length > 0 ?
              
              
               (
                user.tag.map((item, idx) => (
                  <span
                    key={idx}
                    className="px-2 py-1 rounded-full bg-blue-500 text-white font-semibold"
                  >
                        {item}  
                </span>
              ))) :  (  <span className="text-gray-500 italic">
          No tags available
        </span>)}
            </div>
          </div>
        </div>

      {/* Row 3: Status & Priority */}
      <div className="flex space-x-4 mb-4">
        <div className="flex-1 border rounded-lg p-4 shadow-md bg-gray-50">
          <div className="text-lg font-bold text-black mb-1">Status</div>
          <div className="text-md text-gray-700 font-semibold">{user.status || 'N/A'}</div>
        </div>
        <div className="flex-1 border rounded-lg p-4 shadow-md bg-gray-50">
          <div className="text-lg font-bold text-black mb-1">Priority</div>
          <div className="text-md text-gray-700 font-semibold">{user.priority || 'N/A'}</div>
        </div>
      </div>

      {/* Row 4: Note */}
      <div className="flex mb-4">
        <div className="flex-1 border rounded-lg p-4 shadow-md bg-gray-50">
          <div className="text-lg font-bold text-black mb-1">Note</div>
          <div className="text-md text-gray-700 font-semibold">{user.note || 'N/A'}</div>
        </div>
      </div>
    </div>
  );
};

export default View_submission;
