'use client'
import Link from 'next/link'
import { LuFacebook } from 'react-icons/lu'
import { PiTiktokLogoThin, PiYoutubeLogoLight } from 'react-icons/pi'
import { CiInstagram } from 'react-icons/ci'
import { FaArrowLeftLong } from 'react-icons/fa6'
import WordUnderline from './WordUnderline'
import Slider from 'react-slick'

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



export default function HeroSection({data = []}) {

    console.log("backgrounds data", data);

    const slides = [
        {
            id: 1,
            title: (
                <h1 className="text-2xl md:text-4xl font-bold">
                   شركة Curve Agency هي وكاله رائدة في التسويق <WordUnderline word={'الالكتروني'} />
                </h1>
            ),
            desc: ' تواصل معنا الآن لتحقيق أهدافك الرقمية وتعزيز نمو نموك الرقمي.',
            img: data[0]?.url ?? '/hero/marketing-bg-1.webp',
        },
        {
            id: 2,
            title: (
                <h1 className="text-2xl md:text-4xl font-bold">
                    استراتيجيات إعلانية مبتكرة لزيادة التفاعل{' '}
                    <WordUnderline word={'مع علامتك'} />
                </h1>
            ),
            desc: 'قم بتحقيق نتائج فعالة مع خططنا التسويقية المخصصة لاحتياجات عملك.',
            img: data[1]?.url || '/hero/marketing-bg-2.webp',
        },
        {
            id: 3,
            title: (
                <h1 className="text-2xl md:text-4xl font-bold">
                    تعزيز وجودك <WordUnderline word={' الرقمي'} />
                    من خلال السوشيال ميديا
                </h1>
            ),
            desc: 'نحن نصنع محتوى يجذب جمهورك ويبني علامتك التجارية.',
            img: data[2]?.url || '/hero/marketing-bg-3.webp',
        },
    ]

    const settings = {
        infinite: true,
        speed: 500,
        autoplay: true,
        autoplaySpeed: 2000,
        slidesToShow: 1, // Show only one slide at a time (full section)
        slidesToScroll: 1,
        fade: false, // Smooth transition between backgrounds
        pauseOnHover: true,
        arrows: false,
    }

    return (
        <section className="relative w-full text-white">
            {/* Social Icons */}
            <div
                data-aos="fade-right"
                data-aos-delay={'400'}
                className="flex flex-row md:flex-col absolute top-[90%] md:top-1/2 md:-translate-y-1/2 left-1/2 -translate-x-1/2 md:translat-0 md:left-0 z-50 justify-center ml-4 md:ml-10 gap-2"
            >
                {socials.map((item) => (
                    <Link
                        target="_blank"
                        rel="noopener noreferrer"
                        key={item.id}
                        href={item.href}
                        className="flex flex-row-reverse gap-3 border transition-colors hover:border-transparent hover:bg-darkMainBlue border-white p-2 text-white rounded-full items-center"
                    >
                        {item.icon}
                    </Link>
                ))}
            </div>

            {/* Slider */}
            <Slider {...settings}>
                {slides.map((slide) => (
                    <div key={slide.id} dir="rtl">
                        <div
                            className="relative min-h-screen flex flex-col justify-center items-center text-center px-6 md:px-12 bg-cover bg-center"
                            style={{ backgroundImage: `url(${slide.img})` }}
                        >
                            <div className="absolute inset-0 bg-black/70"></div>

                            <div
                                data-aos="fade-up"
                                className="relative max-w-3xl flex flex-col justify-center items-center text-center gap-6 text-white"
                            >
                                {slide.title}
                                <p
                                    data-aos="fade-up"
                                    data-aos-delay={'800'}
                                    className="text-sm md:text-base text-white break-words"
                                >
                                    {slide.desc}
                                </p>

                                <Link
                                    href="#contact"
                                    data-aos="fade-up"
                                    data-aos-delay={'1200'}
                                    className="bg-darkMainBlue/80 max-w-fit text-nowrap flex items-center gap-2 text-white text-sm xl:text-base px-5 py-3 rounded-3xl hover:bg-darkMainBlue transition-colors"
                                >
                                    <FaArrowLeftLong /> تواصل معنا
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
            </Slider>
        </section>
    )
}
