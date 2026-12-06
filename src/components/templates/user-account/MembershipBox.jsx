import React from 'react'
import Link from 'next/link'
const MembershipBox = () => {
  return (
    <>
      <div className="flex justify-center items-center px-4 sm:px-6 py-6 sm:py-10">
        <div className="bg-white dark:bg-gray-800 shadow-sm border border-gray-200 dark:border-gray-700 rounded-lg w-full max-w-sm">
          <a href="#">
            <img
              className="rounded-t-lg w-full h-[200px]"
              src="/images/rob-lambert-9Q_pLLP_jmA-unsplash.jpg"
              alt=""
            />
          </a>
          <div className="p-5">
            <a href="#">
              <h5 className="mb-2 font-bold text-gray-900 dark:text-white text-2xl tracking-tight">
                iiw
              </h5>
            </a>
            <p className="mb-3 font-normal text-gray-700 dark:text-gray-400">
              عضویت IIW
            </p>
            <div className="flex flex-col sm:flex-row gap-2 sm:justify-between">
              <Link
                // href={`/courses/${href}/${shortName}`}
                href=""
                className="inline-flex items-center bg-red-800 hover:bg-red-900 dark:bg-blue-600 dark:hover:bg-blue-700 px-3 py-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 font-medium text-white text-sm text-center"
              >
                شما ثبت نام کرده اید
              </Link>

              <Link
                // href={`/user-account/myCourses/classinfo/${shortName}`}
                href=""
                className="inline-flex items-center bg-red-800 hover:bg-red-900 dark:bg-blue-600 dark:hover:bg-blue-700 px-3 py-2 rounded-lg focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-800 font-medium text-white text-sm text-center"
              >
                راهنمای عضویت
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default MembershipBox
