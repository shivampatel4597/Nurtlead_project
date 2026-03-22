import React from 'react';
import { useSelector } from 'react-redux';

const View_user = ({ showRightSidebar, setShowRightSidebar, selectedUser }) => {
  const users = useSelector(state => state.user.users);
  const data = users.find(user => user.id === selectedUser?.id);

  if (!data) return null; // optional: prevents rendering when user not found

  return (
    <>
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-1/2 bg-white border-l border-gray-200 shadow-lg overflow-y-auto p-6 transform ${
          showRightSidebar ? 'translate-x-0' : 'translate-x-full'
        } transition-transform duration-300 ease-in-out z-50`}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-8 border-b pb-3">
          <h2 className="text-2xl font-bold text-gray-500 ">User Details</h2>
          <button
            className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded-lg text-sm text-white font-medium transition-all"
            onClick={() => setShowRightSidebar(false)}
          >
            Close
          </button>
        </div>

        {/* User Details */}
        <div className="space-y-6">
          {/* Row 1 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-gray-50">
              <div className="text-sm text-gray-500 mb-1">Role</div>
              <div className="text-lg font-semibold text-gray-800">{data.details?.role}</div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-gray-50">
              <div className="text-sm text-gray-500 mb-1">Name</div>
              <div className="text-lg font-semibold text-gray-800">{data.details?.name}</div>
            </div>
          </div>

          {/* Row 2 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-gray-50">
              <div className="text-sm text-gray-500 mb-1">Gender</div>
              <div className="text-lg font-semibold text-gray-800">{data.details?.gender}</div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-gray-50">
              <div className="text-sm text-gray-500 mb-1">Email</div>
              <div className="text-lg font-semibold text-gray-800">{data.details?.email}</div>
            </div>
          </div>

          {/* Row 3 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-gray-50">
              <div className="text-sm text-gray-500 mb-1">Phone</div>
              <div className="text-lg font-semibold text-gray-800">{data.details?.phone}</div>
            </div>

            <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-gray-50">
              <div className="text-sm text-gray-500 mb-1">Status</div>
              <div className="text-lg font-semibold text-gray-800">{data.details?.status}</div>
            </div>
          </div>

          {/* Row 4 */}
          <div className="border border-gray-200 rounded-lg p-4 shadow-sm bg-gray-50">
            <div className="text-sm text-gray-500 mb-1">Address</div>
            <div className="text-lg font-semibold text-gray-800">{data.details?.address}</div>
          </div>
        </div>
      </div>
    </>
  );
};

export default View_user;
