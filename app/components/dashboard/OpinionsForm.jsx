'use client'
import {
    addOpinion,
    getOpinion,
    removeOpinion,
} from '@/app/actions/pageActions'
import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import toast from 'react-hot-toast'
import TestimonialsCard from '../TestimonialsCard'
import { ImSpinner10 } from 'react-icons/im'
import { FaCloudArrowUp } from 'react-icons/fa6'
import { upload } from '@/app/libs/upload'

export default function CommentForm() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)

    const {
        register,
        handleSubmit,
        reset,
        setValue,
        formState: { errors },
    } = useForm()

    const fetchData = async () => {
        setLoading(true)

        try {
            const res = await getOpinion()

            if (!res.success) {
                toast.error(res.message || 'Something went wrong')
                return
            }

            setData(res.data)
        } catch (error) {
            toast.error('Error fetching data:', error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()
    }, [])

    const onSubmit = async (data) => {
        if(!data.image){
            toast.error('Please select an image.')
            return
        }
      
        const result = await addOpinion({
            id: `opinion-${Date.now()}`,
            ...data,
        })

        if (!result.success) {
            toast.error(result.message || 'Something went wrong')
            return
        }

        await fetchData()
        toast.success('Comment submitted successfully!')
        reset() // Reset form after submission
    }

    function handleUpload(ev) {

        console.log('gallery', ev.target.files[0])
        upload(ev, (uploadedImageUrl) => {
            setValue('image', uploadedImageUrl)
        })
    }

    const handleDelete = async (id) => {
        const result = await removeOpinion(id)

        if (!result.success) {
            toast.error(result.message || 'Something went wrong')
            return
        }

        await fetchData()
        toast.success('Comment deleted successfully!')
    }

    return (
        <div className="w-[97%] mx-auto bg-white p-6 rounded-lg shadow-md overflow-y-auto">
            <h2 className="text-xl font-bold mb-4">Leave a Comment</h2>
            <form
                onSubmit={handleSubmit(onSubmit)}
                className="flex flex-col gap-4"
            >
                {/* add form */}
                <div className="">
                    <input
                        onChange={(e) => handleUpload(e)}
                        id="gallery-input"
                        type="file"
                        className="hidden"
                    />
                    <label
                        htmlFor="gallery-input"
                        className="border mt-2 p-2 flex items-center gap-1 text-gray-600 cursor-pointer mb-2 justify-center"
                    >
                        <FaCloudArrowUp />
                        <span>Add Image</span>
                    </label>
                </div>
                {/* Username */}
                <div>
                    <label className="block text-sm font-medium">
                        Username
                    </label>
                    <input
                        type="text"
                        {...register('name', {
                            required: 'Username is required',
                        })}
                        className="w-full p-2 border rounded-md"
                    />
                    {errors.name && (
                        <p className="text-red-500 text-sm">
                            {errors.name.message}
                        </p>
                    )}
                </div>

                {/* Title */}
                <div>
                    <label className="block text-sm font-medium">
                        Company Name
                    </label>
                    <input
                        type="text"
                        {...register('company', {
                            required: ' Company Name is required',
                        })}
                        className="w-full p-2 border rounded-md"
                    />
                    {errors.company && (
                        <p className="text-red-500 text-sm">
                            {errors.company.message}
                        </p>
                    )}
                </div>

                {/* Comment */}
                <div>
                    <label className="block text-sm font-medium">Message</label>
                    <textarea
                        {...register('message', {
                            required: 'Message is required',
                        })}
                        className="w-full p-2 border rounded-md"
                        rows="4"
                    />
                    {errors.message && (
                        <p className="text-red-500 text-sm">
                            {errors.message.message}
                        </p>
                    )}
                </div>

                {/* Submit Button */}
                <button
                    disabled={loading}
                    type="submit"
                    className={`bg-blue-500 text-white p-2 rounded-md hover:bg-blue-600 transition ${loading && 'cursor-not-allowed'}`}
                >
                    Submit
                </button>
            </form>

            {!loading ? (
                <div className="grid grid-cols-2 md:grid-col-3 xl:grid-col-4 gap-4 mt-8">
                    {data.length > 0 ? (
                        data.map((item, i) => (
                            <div
                                className="w-full h-full relative"
                                key={item.id}
                            >
                                <div className="absolute top-0 left-0 w-full h-full flex items-end justify-center pb-2 px-10">
                                    <button
                                        onClick={() => handleDelete(item.id)}
                                        className="bg-red-500 text-white py-2 px-4 block mx-auto w-full gap-2 items-center justify-center"
                                    >
                                        Delete
                                    </button>
                                </div>
                                <TestimonialsCard data={item} i={i} />
                            </div>
                        ))
                    ) : (
                        <p className="text-center font-bold text-lg">
                            No comments yet
                        </p>
                    )}
                </div>
            ) : (
                <div className="w-full h-40 flex items-center justify-center">
                    <ImSpinner10 size={30} className="animate-spin" />
                </div>
            )}
        </div>
    )
}
