'use client'
import 'slick-carousel/slick/slick.css'
import 'slick-carousel/slick/slick-theme.css'

import AOS from 'aos'
import 'aos/dist/aos.css'
import BrandsSlider from '../components/BrandsSlider'
import TestimonialsSection from '../components/TestimonialsSection'
import ContactSection from '../components/ContactSection'
import HeroSection from '../components/HeroSection'
import ServesSection from '../components/ServesSection'
import { useEffect, useState } from 'react'
import WhatsappBtn from '../components/WhatsappBtn'
import toast from 'react-hot-toast'
import Image from 'next/image'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

export default function Home() {
    const [data, setData] = useState([])
    const [loading, setLoading] = useState(false)

    const fetchData = async () => {
        setLoading(true)

        try {
            const res = await fetch('/api/getPage')
            const data = await res.json()

            console.log('data inside', data)
            if (!data.success) {
                toast.error(data.message || 'Something went wrong')
                return
            }

            setData(data.data)
        } catch (error) {
            toast.error('Error fetching data:', error)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetchData()

        AOS.init({
            duration: 500, // Animation duration
            once: true,
            offset: 230, // Offset from the top before animation starts
            easing: 'ease-in-out', // Easing effect
        })
    }, [])

    const { opinions, logosClients, heroSection } = data ?? []

    return (
        <>
            {!loading ? (
                <>
                    <Navbar />

                    <HeroSection data={heroSection} />
                    <div className="max-w-6xl mx-auto">
                        <ServesSection />
                        <BrandsSlider data={logosClients} />
                        <TestimonialsSection data={opinions} />
                        <ContactSection />
                    </div>
                    <WhatsappBtn />

                    <Footer />
                </>
            ) : (
                <div className="w-full h-screen flex items-center justify-center">
                    <Image
                        src="/logo.png"
                        width={200}
                        height={200}
                        alt="loading"
                        className="animate-pulse"
                    />
                </div>
            )}
        </>
    )
}
