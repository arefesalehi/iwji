'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React from 'react'
import swal from 'sweetalert'

const SideBar = () => {
  const router = useRouter()
  const logout = () => {
    swal({
      title: 'ایا از خروج اطمینان دارید ؟',
      icon: 'warning',
      buttons: ['خیر', 'بله'],
    }).then(async (result) => {
      if (result) {
        const res = await fetch('/api/auth/signout', {
          method: 'POST',
        })
        if (res.status === 200) {
          swal({
            title: 'شما با موفقیت از اکانت خارج شدید',
            icon: 'sucees',
            buttons: 'ok',
          }).then(() => {
            router.replace('/')
          })
        }
      }
    })
  }

  return (
    <>
      <div className="bg-white m-auto mt-2 md:mt-20 p-2 sm:p-3 md:pt-5 md:pb-3 rounded-[16px] md:rounded-[20px] w-full md:w-[90%] h-auto overflow-x-auto md:overflow-hidden text-sm lg:text-base">
        <ul className="flex md:flex-col justify-start md:justify-start items-stretch md:items-start text-xs sm:text-sm md:text-base min-w-max md:min-w-0">
          <div className="bg-red-800 mb-0 md:mb-3 p-3 md:p-4 border-gray-300 rounded-lg md:rounded-tl-[30px] md:rounded-bl-[90px] w-auto md:w-[80%] text-white shrink-0">
            <Link href="/user-account" className="">
              پیشخوان
            </Link>
          </div>
          <div className="hover:bg-red-800 mb-0 md:mb-3 p-3 md:p-4 border-gray-300 md:border-r-6 hover:rounded-lg md:hover:rounded-tl-[30px] md:hover:rounded-bl-[90px] w-auto md:w-[80%] hover:text-white shrink-0">
            <div>
              <Link
                href="/user-account/myCourses"
                // className="z-0 absolute inset-0 transition-transform translate-x-full group-hover:translate-x-0 duration-500 ease-in-out"
              >
                دوره های من
              </Link>
            </div>
          </div>
          <div className="hover:bg-red-800 mb-0 md:mb-3 p-3 md:p-4 border-gray-300 md:border-r-6 hover:rounded-lg md:hover:rounded-tl-[30px] md:hover:rounded-bl-[90px] w-auto md:w-[80%] hover:text-white shrink-0">
            {' '}
            <Link href="/user-account/transaction" className="">
              تراکنش ها
            </Link>
          </div>{' '}
          <div className="hover:bg-red-800 mb-0 md:mb-3 p-3 md:p-4 border-gray-300 md:border-r-6 hover:rounded-lg md:hover:rounded-tl-[30px] md:hover:rounded-bl-[90px] w-auto md:w-[80%] hover:text-white shrink-0">
            <Link href="/user-account/tickets">تیکت ها</Link>
          </div>
          <div className="hover:bg-red-800 mb-0 md:mb-3 p-3 md:p-4 border-gray-300 md:border-r-6 hover:rounded-lg md:hover:rounded-tl-[30px] md:hover:rounded-bl-[90px] w-auto md:w-[80%] hover:text-white shrink-0">
            {' '}
            <Link href="/user-account/myWebinars">وبینارهای من</Link>
          </div>
          <div className="hover:bg-red-800 mb-0 md:mb-3 p-3 md:p-4 border-gray-300 md:border-r-6 hover:rounded-lg md:hover:rounded-tl-[30px] md:hover:rounded-bl-[90px] w-auto md:w-[80%] hover:text-white shrink-0">
            {' '}
            <Link href="/user-account/IIWmembership"> عضویت IIW</Link>
          </div>
          <div className="hover:bg-red-800 mb-0 md:mb-3 p-3 md:p-4 border-gray-300 md:border-r-6 hover:rounded-lg md:hover:rounded-tl-[30px] md:hover:rounded-bl-[90px] w-auto md:w-[80%] hover:text-white shrink-0">
            {' '}
            <Link href="/user-account/accountDetail"> جزئیات حساب</Link>
          </div>
          <div
            onClick={logout}
            className="hover:bg-red-800 mb-0 md:mb-3 p-3 md:p-4 border-gray-300 md:border-r-6 hover:rounded-lg md:hover:rounded-tl-[30px] md:hover:rounded-bl-[90px] w-auto md:w-[80%] hover:text-white shrink-0"
          >
            {' '}
            <Link href=""> خروج</Link>
          </div>
        </ul>
      </div>
    </>
  )
}

export default SideBar
