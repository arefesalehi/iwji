'use client'
import Image from 'next/image'
import React from 'react'
import { useTranslation } from 'react-i18next'

const CourseSupport = () => {
  const { t, i18n } = useTranslation('coursesupport')
  return (
    <>
      <h1 className="flex mt-8">
        <div className="border-red-800 border-b-8 rounded-[10px] w-[40px] h-[15px]"></div>
        <p className={` ${i18n.language === 'fa' ? 'mr-3' : 'ml-3'} text-xl`}>
      
             {i18n.language === 'fa' ?'پشتیبانی دوره': t('title')}
        </p>
      </h1>
      <div className="bg-white mt-10 mb-20 p-10 rounded-[20px] w-full h-auto text-md text-justify [box-shadow:rgba(60,_64,_67,_0.3)_0px_1px_2px_0px,_rgba(60,_64,_67,_0.15)_0px_1px_3px_1px]">
        <h1 className="mt-5 mb-2 font-semibold text-red-800 text-base lg:text-lg">
          {i18n.language === 'fa' ?'پشتیبانی در یادگیری ': t('supportLearningTitle')}
     
        </h1>
        <p className="py-2">
          {i18n.language === 'fa' ?        "پشتیبانی دوره ها در یادگیری به سه روش متفاوت انجام خواهد شد . شما میتوانید با انتخاب هر یک از این روش های بهترین پشتیبانی را دریافت کنید"
: t('supportLearningText')}

        </p>

        <h1 className="mt-5 mb-2 font-semibold text-red-800 text-base lg:text-lg">
                    {i18n.language === 'fa' ?"چه پشتیبانی بهتر است؟": t('whichSupportTitle')}

         
        </h1>

        <ul>
          <li>-  {i18n.language === 'fa' ?"پشتیبانی بصورت تیکت": t('supportList1')}</li>
          <li>-  {i18n.language === 'fa' ?"پشتیبانی بصورت تلفنی": t('supportList2')}</li>
          <li>-   {i18n.language === 'fa' ?"پشتیبانی بصورت تلگرام و واتس اپ": t('supportList3')}</li>
         <li>- {i18n.language === 'fa' ?"پشتیبانی به صورت سایت": t('supportList4')}</li>
        </ul>
        <Image
          src="/images/Capture.PNG"
          width={800}
          height={200}
          className=""
          alt='pic'
        />
      </div>
    </>
  )
}

export default CourseSupport
