import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { updateSubmissions } from '../redux/features/submissionSlice';
import { toast } from 'react-toastify';
import { useForm } from 'react-hook-form';
import { LoaderCircle, X } from 'lucide-react';

const EditSubmission = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const submissions = useSelector((state) => state.submission.submissions || []);
  const workflows = useSelector((state) => state.workflow.workflows || []);


  const submission = submissions?.data?.companySubmission?.submission?.find(
    (submission) => String(submission.id) === String(id)
  );
  const filterWorkflow = workflows?.find((workflow) => (workflow.id == submission.workflowId))


  const columns = filterWorkflow?.triggerConfig?.fieldMappings?.fields


  // Prevent rendering if submission lead  is not found
  if (!submission) {
    toast.error('Lead not found');
    navigate(-1);
    return null;
  }

  const [loading, setLoading] = useState(false);
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  useEffect(() => {
    if (submission) {
      reset({
        ...submission.payload,
        priority: submission.priority || null,
        status: submission.status || null,
        note: submission.note || '',
      });
    } else {
      // Prevent rendering if submission not found
      toast.error('Submission not found');
      navigate(-1);
    }
  }, [submission, reset, navigate]);

  const onSubmit = async (formData) => {
    const payload = {}

    columns.forEach((col) => {
      if (formData[col] !== undefined) {
        payload[col] = formData[col]
        delete formData[col]
      }
    })


    setLoading(true);
    // Transform requirement back to array of strings for submission
    const submitData = {
      ...formData,
      payload
    }


try {
  const data = await dispatch(
    updateSubmissions({ id, update: submitData })
  ).unwrap();
    setLoading(false);
  toast.success(data.message || 'Submission updated successfully');
  navigate('/submission');
} catch (err) {
  toast.error(err?.message || 'Failed to update');
}


  };

  if (!submission) return null; // Don't render if not found

  return (
    <div className="flex md:items-center md:justify-center min-h-screen p-4">
      <div className="w-full max-w-2xl shadow-md border rounded-sm md:flex-row overflow-hidden">
        <div className="w-full p-8">
          <div className="flex items-center justify-between mb-4">
            <h1 className="text-2xl font-semibold text-black">Edit Submission</h1>
            <button
              aria-label="Close form"
              className="bg-red-500 text-white rounded-sm cursor-pointer"
              onClick={() => navigate(-1)}
            >
              <X />
            </button>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {columns.map((col, index) => {
              const requiredFields = ['name', 'email', 'phone'];
              const isRequired = requiredFields.includes(col.toLowerCase())
              return (
                <div key={index}>
                  <label className="block mb-1 font-medium text-gray-500">
                    {col.charAt(0).toUpperCase() + col.slice(1)} {isRequired && <span className="text-red-600 ml-1">*</span>}
                  </label>
                  <input
                    type="text"
                    {...register(`${col}`, isRequired ? { required: `${col} is required` } : {})}
                    placeholder={`Enter your ${col}`}
                    className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  />
                  {errors[col] && (
                    <p className="text-red-500 text-sm mt-1">{errors[col].message}</p>
                  )}
                </div>
              )
            }
            )}



            <div className="w-full flex items-center gap-10">
              <div className="w-1/2">
                <label htmlFor="priority" className="text-gray-500 block mb-1 font-medium">
                  Priority
                </label>
                <select
                  {...register('priority', { required: false })}
                  className="w-full px-4 py-2 border rounded-md bg-gray-100"
                >
                  <option value="">Select...</option>
                  <option value="HIGH">High</option>
                  <option value="MEDIUM">Medium</option>
                  <option value="LOW">Low</option>
                </select>
                {errors.priority && (
                  <p className="text-red-500 text-sm mt-1">{errors.priority.message}</p>
                )}
              </div>
              <div className="w-1/2">
                <label htmlFor="status" className="block mb-1 font-medium text-gray-500">
                  Status
                </label>
                <select
                  {...register('status', { required: false })}
                  className="w-full px-4 py-2 border rounded-md bg-gray-100"
                >
                <option value="" >Select...</option>
                  <option value="INPROGRESS">In Progress</option>
                  <option value="CLOSED">Closed / Inactive</option>
                  <option value="CONVERTED">Converted</option>
                </select>
                {errors.status && (
                  <p className="text-red-500 text-sm mt-1">{errors.status.message}</p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="note" className="block mb-1 font-medium text-gray-500">
                Note
              </label>
              <input
                id="note"
                type="text"
                {...register('note', { required: false })}
                placeholder="Write your note"
                className="w-full px-4 py-2 border rounded-md bg-gray-100 focus:outline-none focus:ring-2 focus:ring-purple-500"
              />
              {errors.note && (
                <p className="text-red-500 text-sm mt-1">{errors.note.message}</p>
              )}
            </div>

            <div className="flex items-center justify-center gap-4">
              <div className="text-center">
                <button
                  type="button" // Changed to type="button" to prevent form submission
                  className="hover:bg-red-300 text-red-600 font-semibold px-10 py-4 rounded-md transition border border-red-300"
                  onClick={() => {
                    reset();
                    navigate(-1);
                  }}
                >
                  Cancel
                </button>
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-blue-600 hover:bg-purple-700 text-white font-semibold px-10 py-4 rounded-md transition"
                  disabled={loading}
                >
                  {loading ? <LoaderCircle className="animate-spin" /> : 'Submit'}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditSubmission;
