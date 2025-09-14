import Image from "next/image";
import { GoPerson } from "react-icons/go";

export default function TestimonialsCard({ data, i }) {
  return (
    <div data-aos="zoom-out" data-aos-delay={300 * i} className="p-4 bg-lightYellow rounded-xl mx-2 h-52">
      <div className="text-right text-black">
        <div className="flex flex-row-reverse gap-3 items-center">
          <div className="bg-white p-1 rounded-full">
            {data?.image ? (
              <div className="relative size-12">
              <Image
                src={data.image}
                alt={data.name}
                width={100}
                height={100}
                className="h-full w-full object-contain rounded-full"
              />
              </div>
            ) : (
              <GoPerson className="size-12" />
            )}
          </div>
          <div>
            <p className="md:text-base font-medium">{data.name}</p>
            <p className="text-xs font-light text-[#5a5a5a]">{data.company}</p>
          </div>
        </div>
        <p className="mt-4 text-sm font-light text-ellipsis line-clamp-4">{data.message}</p>
      </div>
    </div>
  );
}
