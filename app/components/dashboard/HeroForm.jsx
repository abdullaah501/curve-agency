"use client";
import { FaCloudArrowUp } from "react-icons/fa6";
import { FaGripLinesVertical, FaLink, FaSave, FaTrash } from "react-icons/fa";

import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { ReactSortable } from "react-sortablejs";
import SubmitButton from "../btns/SubmitButton";
import {
  getHeroBackground,
  updateHeroBackground,
} from "@/app/actions/pageActions";
import { upload } from "@/app/libs/upload";
import { ImSpinner10 } from "react-icons/im";

export default function HeroForm() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(false);

  async function save() {
    const res = await updateHeroBackground(data);

    if (res.success) {
      toast.success(res.message);
      setData([]);
      fetchData();
    } else {
      toast.error(res.message || "something went wrong");
    }
  }

  function handleUpload(ev, i) {
    const file = ev.target.files[0];
    if (!file) return;

    upload(ev, (uploadedImageUrl) => {
      setData((prev) => {
        return prev.map((item, index) =>
          index === i ? { ...item, url: uploadedImageUrl } : item
        );
      });
    });
  }

  const fetchData = async () => {
    setLoading(true);

    try {
      const res = await getHeroBackground();

      if (!res.success) {
        toast.error(res.message || "Something went wrong");
        return;
      }

      setData(res.data);
    } catch (error) {
      toast.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div className="bg-white m-8 p-4 shadow w-full max-h-screen overflow-y-auto">
      <form action={save}>
        <h2 className="text-2xl font-bold mb-4">Brands Logos</h2>

        {!loading ? (
          <div className="p-4">
            <ReactSortable
              handle={".handle"}
              list={data}
              setList={setData}
              className="w-full flex flex-wrap justify-between items-center gap-6"
            >
              {data.map((l, i) => (
                <div key={l.key} className="mt-8 md:flex gap-6 items-center">
                  <div className="cursor-grab text-slate-500">
                    <FaGripLinesVertical />
                  </div>
                  <div className="text-center">
                    <p className="text-smt text-slate-700 font-medium">
                      BG for slide:{i + 1}
                    </p>
                    <div className="bg-gray-300 relative aspect-square overflow-hidden w-56 h-w-56 inline-flex justify-center items-center">
                      <Image
                        className="w-full h-full object-cover"
                        src={l.url}
                        alt={"image" + i}
                        width={224}
                        height={224}
                      />
                      {!l.url && <FaLink />}
                    </div>
                    <div className="">
                      <input
                        onChange={(e) => handleUpload(e, i)}
                        id={`gallery-input-${i}`} // Unique ID for each input
                        type="file"
                        className="hidden"
                      />
                      <label
                        htmlFor={`gallery-input-${i}`} // Label targets the correct input
                        className="border mt-2 p-2 flex items-center gap-1 text-gray-600 cursor-pointer mb-2 justify-center"
                      >
                        <FaCloudArrowUp />
                        <span>Update Image</span>
                      </label>
                    </div>
                  </div>
                </div>
              ))}
            </ReactSortable>
          </div>
        ) : (
          <div className="w-full h-40 flex items-center justify-center">
            <ImSpinner10 size={30} className="animate-spin" />
          </div>
        )}
        <div className="border-t pt-4 mt-4">
          <SubmitButton className="max-w-xs mx-auto">
            <FaSave />
            <span>Save</span>
          </SubmitButton>
        </div>
      </form>
    </div>
  );
}
