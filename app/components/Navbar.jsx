'use client'
import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { RxHamburgerMenu, RxCross2 } from 'react-icons/rx'

export default function Navbar() {
    const [isFixed, setIsFixed] = useState(false)
    const [isOpen, setIsOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 100) {
                setIsFixed(true)
            } else {
                setIsFixed(false)
            }
        }

        window.addEventListener('scroll', handleScroll)

        return () => {
            window.removeEventListener('scroll', handleScroll)
        }
    }, [])

    return (
        <nav
            className={`${isFixed ? 'fixed top-0 left-0 w-full p-2 bg-clip-padding backdrop-filter backdrop-blur-lg bg-opacity-0  z-50' : 'fixed top-0 left-0 w-full z-50 p-2'}`}
        >
            <div className="container mx-auto font-light px-4 py-3 hidden md:flex items-center justify-between">
                <button className="bg-darkMainBlue/80 text-white text-sm xl:text-base px-5 py-3 rounded-3xl hover:bg-darkMainBlue transition-colors">
                    (Pdf) الملف التعريفي
                </button>

                <div className="flex items-center text-sm xl:text-base bg-white py-3 px-8 space-x-8 rounded-3xl">
                    <Link
                        href="#services"
                        className="text-gray-700 hover:text-blueMain transition-colors"
                    >
                        خدماتنا
                    </Link>
                    <Link
                        href="#brands"
                        className="text-gray-700 hover:text-blueMain transition-colors"
                    >
                        شركائنا
                    </Link>
                    <Link
                        href="#testimonials"
                        className="text-gray-700 hover:text-blueMain transition-colors"
                    >
                        آراء العملاء
                    </Link>
                    <Link
                        href="#contact"
                        className="text-gray-700 hover:text-blueMain transition-colors"
                    >
                        تواصل معنا
                    </Link>
                </div>

                <div className="relative">
                    <Link href="#">
                        <Image
                            src="/logo.png"
                            alt="Logo"
                            width={100}
                            height={100}
                        />
                    </Link>
                </div>
            </div>

            <div className="w-full justify-between items-center flex text-white md:hidden px-6 py-4">
                <RxHamburgerMenu
                    size={25}
                    className="text-blueMain cursor-pointer"
                    onClick={() => setIsOpen(!isOpen)}
                />

                <div className={`w-full h-screen fixed top-0 left-0 z-50 transition-transform duration-300 will-change-transform ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
                    <div  className="bg-black/80 bg-clip-padding w-[75%] sm:w-[65%] px-6 py-2 h-full">
                        <div className="w-full flex py-4 justify-end">
                            <RxCross2
                                size={25}
                                className="text-blueMain cursor-pointer"
                                onClick={() => setIsOpen(!isOpen)}
                            />
                        </div>

                        <div className="flex flex-col items-center text-sm xl:text-base text-nowrap text-white py-3 px-8 space-y-10">
                            <Link
                                href="#services"
                                className="hover:text-blueMain transition-colors"
                            >
                                خدماتنا
                            </Link>
                            <Link
                                href="#partners"
                                className="hover:text-blueMain transition-colors"
                            >
                                شركائنا
                            </Link>
                            <Link
                                href="#testimonials"
                                className="hover:text-blueMain transition-colors"
                            >
                                آراء العملاء
                            </Link>
                            <Link
                                href="#contact"
                                className="hover:text-blueMain transition-colors"
                            >
                                تواصل معنا
                            </Link>
                            <Link
                                href="#contact"
                                className="hover:text-blueMain transition-colors"
                            >
                                (Pdf) الملف التعريفي{' '}
                            </Link>
                        </div>
                    </div>
                </div>

                <div className="text-2xl font-bold text-gray-800">
                    <Link href="#">
                        <Image
                            src="/logo.png"
                            alt="Logo"
                            width={100}
                            height={100}
                        />
                    </Link>
                </div>
            </div>
        </nav>
    )
}
