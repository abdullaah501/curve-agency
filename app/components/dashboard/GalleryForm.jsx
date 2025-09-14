'use client'
import { FaCloudArrowUp } from 'react-icons/fa6'
import { FaGripLinesVertical, FaLink, FaSave, FaTrash } from 'react-icons/fa'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import { ReactSortable } from 'react-sortablejs'
import SubmitButton from '../btns/SubmitButton'
import { addClientLogo, getClientLogo, removeClientLogo } from '@/app/actions/pageActions'
import { upload } from '@/app/libs/upload'
import { ImSpinner10 } from 'react-icons/im'

export default function GalleryForm() {
    const [gallery, setGallery] = useState([])
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)
    const nameRef = useRef(null)

    async function save() {
        if (gallery.length === 0) {
            toast.error('Add logo image');
            return;
        }

        const res = await addClientLogo(gallery)

        if (res.success) {
            toast.success(res.message)
            setGallery([])
            nameRef.current.value = ''
            fetchData()
        } else {
            toast.error(res.message || 'something went wrong')
        }
    }

    function handleUpload(ev) {
        const inputValue = nameRef.current.value

        if (inputValue === '') {
            nameRef.current.focus()
            toast.error('fill company name first.')
            return
        }

        console.log('gallery', ev.target.files[0])
        upload(ev, (uploadedImageUrl) => {
            setGallery((prev) => {
                return [
                    ...prev,
                    {
                        key: Date.now().toString(),
                        companyName: inputValue,
                        url: uploadedImageUrl,
                    },
                ]
            })
        })
    }

    function removeLink(linkKeyToRemove) {
        setGallery((prevLinks) =>
            [...prevLinks].filter((l) => l.key !== linkKeyToRemove)
        )
    }

    const fetchData = async () => {
        setLoading(true)

        try {
            const res = await getClientLogo()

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

    const HandleRemoveLogo = async (id) => {
        const result = await removeClientLogo(id)

        if (!result.success) {
            toast.error(result.message || 'Something went wrong')
            return
        }

        await fetchData()
        toast.success('Comment deleted successfully!')
    }
    return (
        <div className="bg-white m-8 p-4 shadow max-h-screen overflow-y-auto">
            <form action={save}>
                <h2 className="text-2xl font-bold mb-4">Brands Logos</h2>

                {/* add form */}
                <div className="">
                    <label
                        htmlFor="company-input"
                        className="mt-2 p-2 flex items-center text-sm font-light gap-1 text-gray-400 mb-2 justify-center"
                    >
                        <span>Add Company Name</span>
                    </label>

                    <input
                        id="company-input"
                        name="companyName"
                        ref={nameRef}
                        required
                        type="text"
                        className="w-full p-2 border rounded-md"
                    />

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

                <div className="p-4">
                    <ReactSortable
                        handle={'.handle'}
                        list={gallery}
                        setList={setGallery}
                        className="w-full flex flex-wrap items-center gap-6"
                    >
                        {gallery.map((l, i) => (
                            <div
                                key={l.key}
                                title={l.companyName}
                                className="mt-8 md:flex gap-6 items-center"
                            >
                                <div className="cursor-grab text-slate-500">
                                    <FaGripLinesVertical />
                                </div>
                                <div className="text-center">
                                    <p className="text-smt text-slate-700 font-medium">
                                        {l.companyName}
                                    </p>
                                    <div className="bg-gray-300 relative aspect-square overflow-hidden w-56 h-w-56 inline-flex justify-center items-center">
                                        <Image
                                            className="w-full h-full object-cover"
                                            src={l.url}
                                            alt={'image' + i}
                                            width={224}
                                            height={224}
                                        />
                                        {!l.url && <FaLink />}
                                    </div>
                                    <div className="pt-4">
                                        <button
                                            onClick={() => removeLink(l.key)}
                                            type="button"
                                            className="w-full bg-gray-300 py-2 px-3 mb-2 h-full flex gap-2 items-center justify-center"
                                        >
                                            <FaTrash />
                                            <span>Remove this logo</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </ReactSortable>
                </div>
                <div className="border-t pt-4 mt-4">
                    <SubmitButton className="max-w-xs mx-auto">
                        <FaSave />
                        <span>Save</span>
                    </SubmitButton>
                </div>
            </form>

            <div className="w-[82%] p-2 flex flex-wrap items-center mt-10 gap-4 mx-auto">
                {!loading ? (
                    data?.length > 0 ? (
                        data.map((l, i) => (
                            <div
                                key={l.key}
                                title={l.companyName}
                                className="mt-8 md:flex gap-6 items-center"
                            >
                             
                                <div className="text-center">
                                    <p className="text-smt text-slate-700 font-medium">
                                        {l.companyName}
                                    </p>
                                    <div className="bg-gray-300 relative aspect-square overflow-hidden w-56 h-w-56 inline-flex justify-center items-center">
                                        <Image
                                            className="w-full h-full object-cover"
                                            src={l.url}
                                            alt={'image' + i}
                                            width={224}
                                            height={224}
                                        />
                                        {!l.url && <FaLink />}
                                    </div>
                                    <div className="pt-4">
                                        <button
                                            onClick={() =>
                                                HandleRemoveLogo(l.key)
                                            }
                                            type="button"
                                            className="w-full bg-gray-300 py-2 px-3 mb-2 h-full flex gap-2 items-center justify-center"
                                        >
                                            <FaTrash />
                                            <span>Remove this logo</span>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <p className="text-center font-bold text-lg">
                            No logos yet
                        </p>
                    )
                ) : (
                    <div className="w-full h-40 flex items-center justify-center">
                        <ImSpinner10 size={30} className="animate-spin" />
                    </div>
                )}
            </div>
        </div>
    )
}
