'use client'
import WordUnderline from './WordUnderline'
import { PiEnvelopeFill } from 'react-icons/pi'
import { FaPhoneAlt } from 'react-icons/fa'
import { MdLocationOn } from 'react-icons/md'
import { useEffect } from 'react'
import Link from 'next/link'

const contactInfo = [
    {
        id: 2,
        icon: <FaPhoneAlt />,
        title: 'رقم الهاتف',
        text: '+201019018290',
        link: 'tel:+201019018290',
    },
    {
        id: 1,
        icon: <PiEnvelopeFill />,
        title: 'البريد الإلكتروني',
        text: 'curveagency0@gmail.com',
        link: 'mailto:curveagency0@gmail.com',
    },

    {
        id: 3,
        icon: <MdLocationOn />,
        title: 'العنوان',
        text: 'الاسماعيلية - مصر',
        link: "https://www.google.com/maps/place/30%C2%B035'31.6%22N+32%C2%B016'38.3%22E/@30.5921022,32.2747363,17z/data=!3m1!4b1!4m4!3m3!8m2!3d30.5921022!4d32.2773112?entry=ttu&g_ep=EgoyMDI1MDIyNi4xIKXMDSoASAFQAw%3D%3D",
    },
]

export default function ContactSection() {
    return (
        <div
            className="flex flex-col-reverse md:flex-row gap-10 mt-32 pb-32 min-h-96 px-3"
            id="contact"
        >
            <div
                data-aos="zoom-in"
                className="flex-1 bg-[#fff5fa] rounded-3xl p-4 h-full w-full"
            >
                <form className="flex flex-col gap-4">
                    <div className="w-full relative before:content-[''] before:transition-all before:absolute before:bottom-0 before:duration-500 before:left-1/2 before:w-0 focus-within:before:w-1/2 before:h-px before:bg-transparent focus-within:before:bg-[#025b5c] after:transition-all after:duration-500 after:w-0 focus-within:after:w-1/2 after:content-[''] after:absolute after:bottom-0 after:right-1/2 after:h-px after:bg-transparent focus-within:after:bg-[#025b5c] ">
                        <input
                            type="text"
                            placeholder="الاسم"
                            className="bg-transparent w-full outline-none p-3 border-b"
                            dir="rtl"
                        />
                    </div>
                    <div className="w-full relative before:content-[''] before:transition-all before:absolute before:bottom-0 before:duration-500 before:left-1/2 before:w-0 focus-within:before:w-1/2 before:h-px before:bg-transparent focus-within:before:bg-[#025b5c] after:transition-all after:duration-500 after:w-0 focus-within:after:w-1/2 after:content-[''] after:absolute after:bottom-0 after:right-1/2 after:h-px after:bg-transparent focus-within:after:bg-[#025b5c] ">
                        <input
                            type="text"
                            placeholder="البريد الالكتروني"
                            className="bg-transparent w-full outline-none p-3 border-b"
                            dir="rtl"
                        />
                    </div>
                    <div className="w-full relative before:content-[''] before:transition-all before:absolute before:bottom-[6px] before:duration-500 before:left-1/2 before:w-0 focus-within:before:w-1/2 before:h-px before:bg-transparent focus-within:before:bg-[#025b5c] after:transition-all after:duration-500 after:w-0 focus-within:after:w-1/2 after:content-[''] after:absolute after:bottom-[6px] after:right-1/2 after:h-px after:bg-transparent focus-within:after:bg-[#025b5c] ">
                        <textarea
                            type="text"
                            placeholder="الرسالة"
                            className="bg-transparent w-full outline-none p-3 border-b h-36"
                            dir="rtl"
                        />
                    </div>

                    <div className="mt-2">
                        <button type="submit">ارسال</button>
                    </div>
                </form>
            </div>

            <div className="md:w-2/5 h-full text-white">
                <h4
                    data-aos="fade-up"
                    className="text-right text-2xl md:text-3xl"
                >
                    <WordUnderline word="معا" /> دعونا نصنع شيئا مميز
                </h4>

                <div className="flex flex-col gap-3 md:text-lg justify-center mt-9 items-end">
                    {contactInfo.map((item, i) => (
                        <div
                            data-aos="fade-up"
                            data-aos-delay={500 * i}
                            key={item.id}
                            className="flex items-center flex-row-reverse justify-end gap-3 text-[#fff5fa] my-4f "
                        >
                            {item.icon}
                            <Link
                                target="_blank"
                                href={item.link}
                                className="flex flex-row-reverse gap-2"
                            >
                                <p dir="rtl">{item.title} :</p>
                                <p>{item.text}</p>
                            </Link>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
