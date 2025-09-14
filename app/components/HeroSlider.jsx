import Link from 'next/link'
import WordUnderline from './WordUnderline'
import { FaArrowLeftLong } from 'react-icons/fa6'

export default function HeroSlider({data}) {
    return (
        <div
            className="min-h-screen flex flex-col justify-center items-center text-center px-6 md:px-12 bg-cover bg-center"
            style={{ backgroundImage: `url(${data.img})` }}
        >
            <div className="absolute inset-0 z-10 bg-black/80 mix-blend-multiply"></div> 

            <div className="w-full h-fit absolute top-1/2 -translate-y-1/2 flex items-center gap-1 z-40">
                <div className="flex flex-col justify-center items-center text-center max-w-2xl mx-auto gap-6 w-fit">
                    {data.title}
                    <p className="text-sm md:text-base text-white break-words">
                        {data.desc}
                    </p>
                    <Link href="#contact" className="bg-darkMainBlue/80 max-w-fit text-nowrap flex items-center gap-2 text-white text-sm xl:text-base px-5 py-3 rounded-3xl hover:bg-darkMainBlue transition-colors">
                        <FaArrowLeftLong /> تواصل معنا
                    </Link>
                </div>
            </div>

        </div>
    )
}
