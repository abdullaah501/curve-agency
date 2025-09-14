import Link from 'next/link'
import React from 'react'
import { FaWhatsapp } from 'react-icons/fa'

export default function WhatsappBtn() {
  return (
    <div className="fixed bottom-6 right-6 z-50">
      <Link href="https://wa.me/201019018290" target="_blank" className='bg-[#25D366] p-3 rounded-full flex transition-colors hover:bg-[#128C7E]'>
        <FaWhatsapp className="text-3xl text-white" />
      </Link>
    </div>
  )
}
