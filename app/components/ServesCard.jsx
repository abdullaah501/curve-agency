import Image from 'next/image'

export default function ServesCard({ data, i }) {
    return (
        <div data-aos="zoom-in-up" data-aos-delay={300 * data.id} className="p-4 pt-10 bg-darkBg rounded-3xl flex flex-col justify-end items-center w-full">
            <div className="relative h-40 w-auto !-mb-10 z-10">
                <Image
                    src={data.img}
                    alt={data.title}
                    width={500}
                    height={500}
                    className="h-full w-auto object-contain hover:scale-110 transition-all duration-500 will-change-transform"
                />
            </div>

            <div className="p-4 bg-blueMain flex flex-col justify-end rounded-3xl min-h-52">
                <div className="text-center pb-4 text-black">
                    <h3 className="md:text-lg font-medium">{data.title}</h3>
                    <p className="mt-4 text-sm line-clamp-4">{data.message}</p>
                </div>
            </div>
        </div>
    )
}
