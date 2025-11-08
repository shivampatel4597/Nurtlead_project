import React, { useEffect, useMemo } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { updateLeads } from '../redux/features/leadSlice';
import { toast } from 'react-toastify';
import { useForm, Controller } from 'react-hook-form';
import CreatableSelect from 'react-select/creatable';
import { LoaderCircle, X } from 'lucide-react';

const EditLead = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const leads = useSelector((state) => state.lead.leads);
    const user = leads.find((user) => user.id == id);

    const workflows = useSelector((state) => state.workflow.workflows || []);
    const filterWorkflow = workflows?.find((workflow) => (workflow.id == user.workflowId))
    const columns = filterWorkflow?.leadFieldMappingConfig?.fields


    // Prevent rendering if user is not found
    if (!user) {
        toast.error('Lead not found');
        navigate(-1);
        return null;
    }


    // Compute requirementOptions safely
    const requirementOptions = useMemo(() => {
        return user.requirements && Array.isArray(user.requirements)
            ? user.requirements.map((req) => ({ value: req, label: req }))
            : [];
    }, [user]);

    const [loading, setLoading] = React.useState(false);
    const {
        register,
        handleSubmit,
        reset,
        control,
        formState: { errors },
    } = useForm();

    useEffect(() => {
        if (user) {
            reset({
                ...user.payload,
                status: user.status || null,
                priority: user.priority,
                note: user.note || '',
                requirements: user.requirements
                    ? user.requirements.map((req) => ({ value: req, label: req }))
                    : [], // Initialize requirement for CreatableSelect
            });
        }
    }, [user, reset]);

    const onSubmit = async (formData) => {

        const payload = {}

        columns.forEach((col) => {
            if (formData[col] !== undefined) {
                payload[col] = formData[col]
                delete formData[col]
            }
        })


        setLoading(true);
        try {
            // Transform requirement back to array of strings for submission
            const submitData = {
                ...formData,
                requirements: formData.requirements
                    ? formData.requirements.map((item) => item.value)
                    : [],
                payload
            };

            console.log(submitData)
            const result = await dispatch(updateLeads({ id, update: submitData }));
            if (updateLeads.fulfilled.match(result)) {
                toast.success(result.payload?.message || 'Lead updated successfully');
            } else {
                toast.error(result.payload?.message || 'Failed to update lead');
            }
        } catch (error) {
            toast.error('An error occurred while updating the lead');
        }
        setLoading(false);
        navigate(-1);
    };

    return (
        <div className="flex md:items-center md:justify-center min-h-screen p-4">
            <div className="w-full max-w-2xl shadow-md border rounded-sm md:flex-row overflow-hidden">
                <div className="w-full p-8">
                    <div className="flex items-center justify-between mb-4">
                        <h1 className="text-2xl font-semibold text-black">Edit Lead</h1>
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

                        <div className="flex flex-col rounded-lg py-2 px-1 shadow-sm">
                            <label htmlFor="requirement" className="text-md text-gray-500 mb-1">
                                Lead Requirements <span className="text-red-600">*</span>
                            </label>
                            <Controller
                                name="requirements"
                                control={control}
                                rules={{ required: 'Requirements are required' }}
                                render={({ field }) => (
                                    <CreatableSelect
                                        {...field}
                                        isMulti
                                        options={requirementOptions}
                                        onChange={(value) => field.onChange(value)}
                                        styles={{
                                            control: (base, state) => ({
                                                ...base,
                                                backgroundColor: '#f9f9f9',
                                                boxShadow: state.isFocused ? '0 0 0 2px rgba(79,70,229,0.2)' : 'none',
                                                borderRadius: '8px',
                                                minHeight: '44px',
                                            }),
                                            multiValue: (base) => ({
                                                ...base,
                                                backgroundColor: '#4f46e5',
                                                borderRadius: '16px',
                                                padding: '0 6px',
                                            }),
                                            multiValueLabel: (base) => ({
                                                ...base,
                                                color: 'white',
                                                fontWeight: '600',
                                                fontSize: '0.85rem',
                                                paddingRight: '4px',
                                            }),
                                            multiValueRemove: (base) => ({
                                                ...base,
                                                color: 'white',
                                                cursor: 'pointer',
                                            }),
                                            option: (base, state) => ({
                                                ...base,
                                                backgroundColor: state.isFocused ? '#eef2ff' : 'white',
                                                color: '#111827',
                                                fontWeight: '500',
                                                padding: '10px 12px',
                                                cursor: 'pointer',
                                            }),
                                            placeholder: (base) => ({
                                                ...base,
                                                color: '#9ca3af',
                                                fontWeight: '500',
                                            }),
                                        }}
                                        formatCreateLabel={(inputValue) => `Create "${inputValue}"`}
                                    />
                                )}
                            />
                            {errors.requirements && (
                                <p className="text-red-500 text-sm mt-1">{errors.requirements.message}</p>
                            )}
                        </div>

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
                                    <option value="">Select...</option>
                                    <option value="ACTIVE">Active</option>
                                    <option value="INACTIVE">Inactive</option>
                                    <option value="PENDING">Pending</option>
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

export default EditLead;