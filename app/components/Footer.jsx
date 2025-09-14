import { FiFacebook } from 'react-icons/fi'
import { CiInstagram } from 'react-icons/ci'
import { PiYoutubeLogoLight } from 'react-icons/pi'
import Link from 'next/link'
import Image from 'next/image'
import { LuFacebook } from 'react-icons/lu'
import { PiTiktokLogoThin } from 'react-icons/pi'

// import Image from 'next/image'

const links = [
    {
        name: 'خدماتنا',
        href: '#service',
    },
    {
        name: 'اراء عملائنا',
        href: '#testimonials',
    },
    {
        name: 'شركاءنا',
        href: '#brands',
    },
    {
        name: 'تواصل معنا',
        href: '#contact',
    },
]

const socials = [
    {
        id: 1,
        icon: <LuFacebook />,
        href: 'https://www.facebook.com/curveagenc',
    },
    {
        id: 2,
        icon: <PiYoutubeLogoLight />,
        href: 'https://www.youtube.com/@CurveAgency0',
    },
    {
        id: 3,
        icon: <CiInstagram />,
        href: 'https://www.instagram.com/curve_agency_',
    },
    {
        id: 4,
        icon: <PiTiktokLogoThin />,
        href: 'https://www.tiktok.com/@curve_agency_',
    },
]

export default function Footer() {
    return (
        <footer className="bg-[#fffaf3] min-h-36">
            <div className="max-w-6xl mx-auto">
                <div className="flex flex-col md:flex-row-reverse gap-6 items-center justify-between md:p-8 p-5  border-b">
                    <div>
                        <Link href="#">
                            <Image
                                src={"/logo-dark.png"}
                                alt="Logo"
                                width={100}
                                height={100}
                            />
                        </Link>
                    </div>
                    <div className="flex flex-row justify-between gap-5">
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-sm text-black font-medium transition-colors hover:text-[#025b5c]"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                    <div className="flex gap-4 mt-4">
                        {socials.map((social) => (
                            <Link
                                target="_blank"
                                rel="noopener noreferrer"
                                key={social.id}
                                href={social.href}
                                className="text-xl transition-colors duration-300 text-black border p-2 rounded-full hover:bg-darkMainBlue/80 hover:border-transparent hover:text-white"
                            >
                                {social.icon}
                            </Link>
                        ))}
                    </div>
                </div>

                <div>
                    <p className="text-sm text-[#5a5a5a] text-center py-5">
                        &copy; {new Date().getFullYear()} - جميع الحقوق محفوظة
                    </p>
                </div>
            </div>
        </footer>
    )
}
