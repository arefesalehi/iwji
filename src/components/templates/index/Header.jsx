'use client'
import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import 'swiper/css'
import 'swiper/css/navigation'
import { useTranslation } from 'react-i18next'
import { i18n } from 'next-i18next'

import { Navigation, Autoplay } from 'swiper/modules'
import ResponsivePoster from '@/components/templates/index/ResponsivePoster'

const Header = ({ posters }) => {
  const { t } = useTranslation()
  const uploadedPosters = Array.isArray(posters) ? posters.filter(Boolean) : []
  const fallbackPoster = {
    _id: 'default-poster',
    title: 'IWJI',
    posterImg_sm: '/images/how-to-weld-menu-fallback.webp',
    posterImg_md: '/images/how-to-weld-menu-fallback.webp',
    posterImg_lg: '/images/how-to-weld-menu-fallback.webp',
    posterImg_xl: '/images/how-to-weld-menu-fallback.webp',
  }
  const items = [fallbackPoster, ...uploadedPosters]

  return (
    <div className="relative bg-yellow-100 w-full h-[610px]">
      <Swiper
        navigation={true}
        modules={[Navigation, Autoplay]}
        autoplay={{ delay: 3000 }}
        loop={true}
        rewind={true}
        dir={i18n?.dir && i18n.dir() === 'rtl' ? 'rtl' : 'ltr'}
        className="h-full"
      >
        {items.map((poster) => (
          <SwiperSlide key={poster._id} className="h-full">
            <div className="relative w-full h-full">
              <ResponsivePoster
                poster={poster}
                className="absolute inset-0 rounded-lg w-full h-[610px] object-cover"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  )
}

export default Header
