
'use client'

import { ArrowLeftIcon } from '@heroicons/react/24/solid'
import { MdKeyboardArrowDown, MdKeyboardArrowLeft } from 'react-icons/md'
import React, { useRef, useState, useEffect } from 'react'
import { IoMdPerson } from 'react-icons/io'
import { MdShoppingCartCheckout } from 'react-icons/md'
import Link from 'next/link'
import Image from 'next/image'
import { IoMenu } from 'react-icons/io5'
import swal from 'sweetalert'
import { useRouter } from 'next/navigation'
import i18n from '@/i18n'
import { useTranslation } from 'react-i18next'

const Navbar = ({ isLogin, initialLocale = 'fa' }) => {
  const normalizedInitialLocale = initialLocale === 'en' ? 'en' : 'fa'

  const [langCode, setLangCode] = useState(normalizedInitialLocale)
  const [lng, setLng] = useState('زبان')

  // Mobile menu states (kept from the original component)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [iscourseOpen, setIsCourseOpen] = useState(false)
  const [isInsidecourseOpen, setIsInsideCourseOpen] = useState(false)
  const [isWebinarOpen, setIsWebinarOpen] = useState(false)
  const [isServiceOpen, setIsServiceOpen] = useState(false)
  const [isInsideServiceOpen, setIsInsideServiceOpen] = useState(false)
  const [isInsideActivityServiceOpen, setIsInsideActivityOpen] = useState(false)
  const [isMembershipOpen, setIsMembershipOpen] = useState(false)
  const [isAboutUsOpen, setIsAboutUsOpen] = useState(false)
  const [isLngOpen, setIsLngOpen] = useState(false)
  const [showLng, setShowLng] = useState(false)

  const menuRef = useRef(null)
  const router = useRouter()
  const { t, i18n: i18nextInstance } = useTranslation('navbar')

  // Apply language direction to the document
  const applyDirection = (code) => {
    const dir = code === 'fa' ? 'rtl' : 'ltr'

    try {
      document.documentElement.lang = code
      document.documentElement.dir = dir
      document.body.classList.remove('rtl', 'ltr')
      document.body.classList.add(dir)

      try {
        localStorage.setItem('NEXT_LOCALE', code)
      } catch (error) {
        // localStorage may be unavailable in some browser contexts.
      }

      document.cookie = `NEXT_LOCALE=${code}; path=/; max-age=${60 * 60 * 24 * 365}`
    } catch (error) {
      console.error('apply direction error:', error)
    }
  }

  // Close the mobile menu and reset all submenu states
  const closeAllMenus = () => {
    setIsMenuOpen(false)
    setIsAboutUsOpen(false)
    setIsCourseOpen(false)
    setIsLngOpen(false)
    setIsMembershipOpen(false)
    setIsServiceOpen(false)
    setIsWebinarOpen(false)
    setIsInsideActivityOpen(false)
    setIsInsideCourseOpen(false)
    setIsInsideServiceOpen(false)
    setShowLng(false)
  }

  // Open the mobile menu in its main state
  const openMobileMenu = () => {
    setIsCourseOpen(false)
    setIsInsideCourseOpen(false)
    setIsWebinarOpen(false)
    setIsServiceOpen(false)
    setIsInsideServiceOpen(false)
    setIsInsideActivityOpen(false)
    setIsMembershipOpen(false)
    setIsAboutUsOpen(false)
    setIsLngOpen(false)
    setIsMenuOpen(true)
  }

  // Initial language
  useEffect(() => {
    const initLanguage = async () => {
      try {
        const savedLang =
          typeof window !== 'undefined'
            ? localStorage.getItem('NEXT_LOCALE')
            : null

        const current = savedLang || normalizedInitialLocale || 'fa'
        const code = current.startsWith('en') ? 'en' : 'fa'

        await i18nextInstance.changeLanguage(code)
        setLangCode(code)
        setLng(
          code === 'fa'
            ? i18nextInstance.t('persian', { ns: 'navbar' }) || 'فارسی'
            : i18nextInstance.t('english', { ns: 'navbar' }) || 'English',
        )
        applyDirection(code)
      } catch (error) {
        console.error('init lang error:', error)
      }
    }

    initLanguage()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Change language when the user selects a language
  const handleChangeLang = async (code) => {
    if (!code) return

    try {
      await i18n.changeLanguage(code)
      setLangCode(code)
      setLng(
        code === 'fa'
          ? i18nextInstance.t('persian', { ns: 'navbar' }) || 'فارسی'
          : i18nextInstance.t('english', { ns: 'navbar' }) || 'English',
      )
      applyDirection(code)
      setShowLng(false)
    } catch (error) {
      console.error('changeLanguage error:', error)
    }
  }

  // Close the menu only when the click is outside the wrapper containing
  // the main menu and every submenu.
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        closeAllMenus()
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
    // closeAllMenus only uses stable React state setters.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Logout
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
            icon: 'success',
            buttons: 'ok',
          }).then(() => {
            router.replace('/')
            router.refresh()
          })
        }
      }
    })
  }

  // Mobile menu position follows the selected language.
  const mobileMenuPosition = langCode === 'fa' ? 'right-3' : 'left-3'
  const mobileForwardIcon = langCode === 'fa' ? 'w-5 h-5' : 'w-5 h-5 rotate-180'
  const mobileBackIcon = langCode === 'fa' ? 'w-5 h-5 rotate-180' : 'w-5 h-5'

  const mobileSubmenuClass = `top-5 ${mobileMenuPosition} z-50 fixed bg-white rounded-xl w-[280px] h-[750px] overflow-y-auto`

  const isAnyMobileSubmenuOpen = [
    iscourseOpen,
    isInsidecourseOpen,
    isWebinarOpen,
    isServiceOpen,
    isInsideServiceOpen,
    isInsideActivityServiceOpen,
    isMembershipOpen,
    isAboutUsOpen,
    isLngOpen,
  ].some(Boolean)

  const renderMobileHeader = (title, onBack) => (
    <div className="flex items-center mx-10 py-5 border-gray-200 border-b-2 text-gray-700">
      <span onClick={onBack} className="ml-3 cursor-pointer">
        <ArrowLeftIcon className={mobileBackIcon} />
      </span>
      {title}
    </div>
  )

  const renderMobileRow = (title, onClick) => (
    <div className="flex justify-between items-center mx-10 py-3 border-gray-200 border-b-2 text-gray-700">
      <p>{title}</p>
      <span
        onClick={onClick}
        className="bg-gray-200 p-3 rounded-lg cursor-pointer"
      >
        <ArrowLeftIcon className={mobileForwardIcon} />
      </span>
    </div>
  )

  const renderMobileLink = (href, translationKey) => (
    <div className="mx-10 py-3 border-gray-200 border-b-2 text-gray-700">
      <Link href={href} onClick={closeAllMenus}>
        {t(translationKey)}
      </Link>
    </div>
  )

  return (
    <>
      <div className="bg-red-800 w-full h-[65px] text-[15px] text-white">
        <div className="flex justify-between items-center h-[65px] container">
          <div className="flex basis-3/4">
            {/* Mobile menu toggle */}
            <div
              onClick={openMobileMenu}
              className="lg:hidden relative flex justify-center items-center bg-gray-200 p-2 rounded-lg text-red-800 text-xl cursor-pointer"
            >
              <IoMenu className="w-[20px] h-[20px]" />
            </div>

            {/* ================= MOBILE MENU ================= */}
            {isMenuOpen && (
              <>
                <div
                  className="z-40 fixed inset-0 bg-black/20 backdrop-blur-sm"
                  onClick={closeAllMenus}
                />

                {/* Ref wraps the main menu and all submenus. */}
                <div ref={menuRef}>
                  {/* Main menu */}
                  {!isAnyMobileSubmenuOpen && (
                    <div
                      className={`top-5 ${mobileMenuPosition} z-50 fixed bg-white opacity-100 rounded-xl w-[3200px] h-[750px] overflow-y-auto scale-95 transition-all duration-300 ease-in-out delay-150 transform`}
                    >
                      <div className="mx-10 py-5 border-gray-200 border-b-2 text-gray-700">
                        <Link href="/" onClick={closeAllMenus}>
                          {t('home')}
                        </Link>
                      </div>

                      {renderMobileRow(t('courses'), () => setIsCourseOpen(true))}
                      {renderMobileRow(t('webinars'), () => setIsWebinarOpen(true))}
                      {renderMobileLink('/articles', 'articles')}
                      {renderMobileRow(t('servicesProjects'), () => setIsServiceOpen(true))}
                      {renderMobileRow(t('membership'), () => setIsMembershipOpen(true))}
                      {renderMobileRow(t('aboutUs'), () => setIsAboutUsOpen(true))}
                      {renderMobileRow(t('language') || 'زبان', () => setIsLngOpen(true))}
                    </div>
                  )}

                  {/* Courses submenu */}
                  {iscourseOpen && (
                    <div className={mobileSubmenuClass}>
                      {renderMobileHeader(t('courses'), () => setIsCourseOpen(false))}

                      {renderMobileRow(
                        t('internationalCourses'),
                        () => setIsInsideCourseOpen(true),
                      )}
                      {renderMobileLink('/courses/local-courses', 'localCourses')}
                      {renderMobileLink('/courses/registerCourse', 'registerCourse')}
                      {renderMobileLink('/catalouge', 'catalogue')}
                      {renderMobileLink('/certificates', 'certificates')}
                    </div>
                  )}

                  {/* International courses submenu */}
                  {isInsidecourseOpen && (
                    <div className={mobileSubmenuClass}>
                      {renderMobileHeader(
                        t('internationalCourses'),
                        () => setIsInsideCourseOpen(false),
                      )}

                      {renderMobileLink('/courses/international-courses/IWE', 'IWE')}
                      {renderMobileLink('/courses/international-courses/IWS', 'IWS')}
                      {renderMobileLink('/courses/international-courses/IWT', 'IWT')}
                    </div>
                  )}

                  {/* Webinars submenu */}
                  {isWebinarOpen && (
                    <div className={mobileSubmenuClass}>
                      {renderMobileHeader(t('webinars'), () => setIsWebinarOpen(false))}

                      {renderMobileLink('/webinars/webinar-signin', 'webinarRegister')}
                      <div className="mx-10 py-3 border-gray-200 border-b-2 text-gray-700">
                        <a href="#">{t('webinarArchive')}</a>
                      </div>
                    </div>
                  )}

                  {/* Services submenu */}
                  {isServiceOpen && (
                    <div className={mobileSubmenuClass}>
                      {renderMobileHeader(
                        t('servicesProjects'),
                        () => setIsServiceOpen(false),
                      )}

                      {renderMobileRow(t('services'), () => setIsInsideServiceOpen(true))}
                      {renderMobileRow(
                        t('industrialActivities'),
                        () => setIsInsideActivityOpen(true),
                      )}
                    </div>
                  )}

                  {/* Educational, technical and consulting services */}
                  {isInsideServiceOpen && (
                    <div className={mobileSubmenuClass}>
                      {renderMobileHeader(t('services'), () => setIsInsideServiceOpen(false))}

                      {renderMobileLink('/services/educational-services', 'educationalServices')}
                      {renderMobileLink('/services/technical-services', 'technicalServices')}
                      {renderMobileLink('/services/consulting-services', 'consultingServices')}
                    </div>
                  )}

                  {/* Industrial activities */}
                  {isInsideActivityServiceOpen && (
                    <div className={mobileSubmenuClass}>
                      {renderMobileHeader(
                        t('industrialActivities'),
                        () => setIsInsideActivityOpen(false),
                      )}

                      {renderMobileLink('/activities/energy', 'energyIndustry')}
                      {renderMobileLink('/activities/automotive', 'automotiveIndustry')}
                      {renderMobileLink('/activities/rail', 'railVehicles')}
                    </div>
                  )}

                  {/* Membership submenu */}
                  {isMembershipOpen && (
                    <div className={mobileSubmenuClass}>
                      {renderMobileHeader(t('membership'), () => setIsMembershipOpen(false))}

                      {renderMobileLink('/membership/register', 'register')}
                      {renderMobileLink('/membership', 'membershipBenefits')}
                    </div>
                  )}

                  {/* About Us submenu */}
                  {isAboutUsOpen && (
                    <div className={mobileSubmenuClass}>
                      {renderMobileHeader(t('aboutUs'), () => setIsAboutUsOpen(false))}

                      {renderMobileLink('/about-us', 'companyIntro')}
                      {renderMobileLink('/contact-us', 'contactUs')}
                      {renderMobileLink('/about-us/help', 'faq')}
                      {renderMobileLink('/gallery', 'gallery')}
                      {renderMobileLink('/department', 'department')}
                    </div>
                  )}

                  {/* Language submenu */}
                  {isLngOpen && (
                    <div className={mobileSubmenuClass}>
                      {renderMobileHeader(t('language') || 'زبان', () => setIsLngOpen(false))}

                      <div
                        className="flex items-center mx-10 py-3 border-gray-200 border-b-2 text-gray-700 cursor-pointer"
                        onClick={async () => {
                          await handleChangeLang('fa')
                          closeAllMenus()
                        }}
                      >
                        <Image
                          width={28}
                          height={20}
                          src="/images/images.png"
                          alt="فارسی"
                          className="ml-2"
                        />
                        <p>{t('persian') || 'فارسی'}</p>
                      </div>

                      <div
                        className="flex items-center mx-10 py-3 border-gray-200 border-b-2 text-gray-700 cursor-pointer"
                        onClick={async () => {
                          await handleChangeLang('en')
                          closeAllMenus()
                        }}
                      >
                        <Image
                          width={28}
                          height={20}
                          src="/images/Flag_of_the_United_States_(DoS_ECA_Color_Standard).svg.png"
                          alt="English"
                          className="ml-2"
                        />
                        <p>{t('english') || 'English'}</p>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}

            {/* ================= DESKTOP MENU ================= */}
            <ul
              className={` ${
                i18n?.dir && i18n.dir() === 'rtl'
                  ? '2xl:text-base text-sm'
                  : 'ltr 2xl:text-sm text-xs'
              } hidden lg:flex justify-center items-center`}
            >
              {/* Home */}
              <li className="px-3">
                <a href="/" className="hover:text-gray-300 transition-colors">
                  {t('home')}
                </a>
              </li>

              {/* Courses */}
              <li className="group relative px-3">
                <span className="flex justify-center items-center hover:text-gray-300 transition-colors cursor-pointer">
                  {t('courses')} <MdKeyboardArrowDown className="mr-1" />
                </span>

                <div className="invisible group-hover:visible top-[35px] right-0 z-50 absolute bg-gray-400 opacity-0 group-hover:opacity-100 px-5 py-2 rounded-[10px] w-[240px] transition-all translate-y-2 group-hover:translate-y-0 duration-300 transform">
                  <div className="group/sub relative py-2">
                    <span className="flex justify-between items-center text-sm cursor-pointer">
                      {t('internationalCourses')}
                      <MdKeyboardArrowLeft className="ml-1" />
                    </span>

                    <div className="invisible group-hover/sub:visible top-0 right-full z-50 absolute bg-gray-400 opacity-0 group-hover/sub:opacity-100 px-5 py-2 rounded-[10px] w-[300px] transition-all translate-x-2 group-hover/sub:translate-x-0 duration-300 transform">
                      <Link
                        href="/courses/international-courses/IWE"
                        className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                      >
                        {t('IWE')}
                      </Link>
                      <Link
                        href="/courses/international-courses/IWS"
                        className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                      >
                        {t('IWS')}
                      </Link>
                      <Link
                        href="/courses/international-courses/IWT"
                        className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                      >
                        {t('IWT')}
                      </Link>
                    </div>
                  </div>

                  <Link
                    href="/courses/local-courses"
                    className="block hover:bg-red-400 px-2 py-3 rounded-[10px]"
                  >
                    {t('localCourses')}
                  </Link>
                  <Link
                    href="/courses/registerCourse"
                    className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                  >
                    {t('registerCourse')}
                  </Link>
                  <Link
                    href="/catalouge"
                    className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                  >
                    {t('catalogue')}
                  </Link>
                  <Link
                    href="/certificates"
                    className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                  >
                    {t('certificates')}
                  </Link>
                </div>
              </li>

              {/* Webinars */}
              <li className="group relative px-3">
                <span className="flex justify-center items-center hover:text-gray-300 transition-colors cursor-pointer">
                  {t('webinars')} <MdKeyboardArrowDown className="mr-1" />
                </span>
                <div className="invisible group-hover:visible top-[35px] right-0 z-50 absolute bg-gray-400 opacity-0 group-hover:opacity-100 px-5 py-2 rounded-[10px] w-[240px] transition-all translate-y-2 group-hover:translate-y-0 duration-300 transform">
                  <Link
                    href="/webinars/webinar-signin"
                    className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                  >
                    {t('webinarRegister')}
                  </Link>
                  <a
                    href="#"
                    className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                  >
                    {t('webinarArchive')}
                  </a>
                </div>
              </li>

              {/* Articles */}
              <li className="group relative px-3">
                <Link
                  href="/articles"
                  className="flex justify-center items-center hover:text-gray-300 transition-colors cursor-pointer"
                >
                  {t('articles')}
                </Link>
              </li>

              {/* Services */}
              <li className="group relative px-3">
                <span className="flex justify-center items-center hover:text-gray-300 transition-colors cursor-pointer">
                  {t('servicesProjects')}
                  <MdKeyboardArrowDown className="mr-1" />
                </span>
                <div className="invisible group-hover:visible top-[35px] right-0 z-50 absolute bg-gray-400 opacity-0 group-hover:opacity-100 px-5 py-2 rounded-[10px] w-[240px] transition-all translate-y-2 group-hover:translate-y-0 duration-300 transform">
                  <div className="group/sub relative py-2">
                    <span className="flex justify-between items-center text-sm cursor-pointer">
                      {t('services')} <MdKeyboardArrowLeft className="ml-1" />
                    </span>
                    <div className="invisible group-hover/sub:visible top-0 right-full z-50 absolute bg-gray-400 opacity-0 group-hover/sub:opacity-100 px-5 py-2 rounded-[10px] w-[300px] transition-all translate-x-2 group-hover/sub:translate-x-0 duration-300 transform">
                      <Link
                        href="/services/educational-services"
                        className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                      >
                        {t('educationalServices')}
                      </Link>
                      <Link
                        href="/services/technical-services"
                        className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                      >
                        {t('technicalServices')}
                      </Link>
                      <Link
                        href="/services/consulting-services"
                        className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                      >
                        {t('consultingServices')}
                      </Link>
                    </div>
                  </div>

                  <div className="group/sub relative py-2">
                    <span className="flex justify-between items-center text-sm cursor-pointer">
                      {t('industrialActivities')}{' '}
                      <MdKeyboardArrowLeft className="ml-1" />
                    </span>
                    <div className="invisible group-hover/sub:visible top-0 right-full z-50 absolute bg-gray-400 opacity-0 group-hover/sub:opacity-100 px-5 py-2 rounded-[10px] w-[300px] transition-all translate-x-2 group-hover/sub:translate-x-0 duration-300 transform">
                      <Link
                        href="/activities/energy"
                        className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                      >
                        {t('energyIndustry')}
                      </Link>
                      <Link
                        href="/activities/automotive"
                        className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                      >
                        {t('automotiveIndustry')}
                      </Link>
                      <Link
                        href="/activities/rail"
                        className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                      >
                        {t('railVehicles')}
                      </Link>
                    </div>
                  </div>
                </div>
              </li>

              {/* Membership */}
              <li className="group relative px-3">
                <span className="flex justify-center items-center hover:text-gray-300 transition-colors cursor-pointer">
                  {t('membership')} <MdKeyboardArrowDown className="mr-1" />
                </span>
                <div className="invisible group-hover:visible top-[35px] right-0 z-50 absolute bg-gray-400 opacity-0 group-hover:opacity-100 px-5 py-2 rounded-[10px] w-[240px] transition-all translate-y-2 group-hover:translate-y-0 duration-300 transform">
                  <a
                    href="/membership/register"
                    className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                  >
                    {t('register')}
                  </a>
                  <a
                    href="/membership"
                    className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                  >
                    {t('membershipBenefits')}
                  </a>
                </div>
              </li>

              {/* About Us */}
              <li className="group relative px-3">
                <span className="flex justify-center items-center hover:text-gray-300 transition-colors cursor-pointer">
                  {t('aboutUs')}
                  <MdKeyboardArrowDown className="mr-1" />
                </span>
                <div className="invisible group-hover:visible top-[35px] right-0 z-50 absolute bg-gray-400 opacity-0 group-hover:opacity-100 px-5 py-2 rounded-[10px] w-[240px] transition-all translate-y-2 group-hover:translate-y-0 duration-300 transform">
                  <Link
                    href="/about-us"
                    className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                  >
                    {t('companyIntro')}
                  </Link>
                  <Link
                    href="/contact-us"
                    className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                  >
                    {t('contactUs')}
                  </Link>
                  <a
                    href="/about-us/help"
                    className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                  >
                    {t('faq')}
                  </a>
                  <Link
                    className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                    href="/gallery"
                  >
                    {t('gallery')}
                  </Link>
                  <Link
                    className="block hover:bg-red-400 px-2 py-3 rounded-[10px] text-sm"
                    href="/department"
                  >
                    {t('department')}
                  </Link>
                </div>
              </li>

              {/* Language */}
              <li className="relative px-3">
                <div
                  className="flex justify-center items-center cursor-pointer"
                  onClick={() => setShowLng(!showLng)}
                >
                  {lng} <MdKeyboardArrowDown className="mr-1" />
                </div>

                {showLng && (
                  <div className="top-[35px] right-0 z-50 absolute bg-gray-400 shadow-lg px-5 py-2 rounded-[10px] w-[240px]">
                    <div
                      className="flex items-center hover:bg-red-400 px-2 py-3 rounded-[10px] cursor-pointer"
                      onClick={() => handleChangeLang('fa')}
                    >
                      <Image
                        width={28}
                        height={20}
                        src="/images/images.png"
                        alt="فارسی"
                        className="ml-2"
                      />
                      <p className="text-sm">{t('persian') || 'فارسی'}</p>
                    </div>
                    <div
                      className="flex items-center hover:bg-red-400 px-2 py-3 rounded-[10px] cursor-pointer"
                      onClick={() => handleChangeLang('en')}
                    >
                      <Image
                        width={28}
                        height={20}
                        src="/images/Flag_of_the_United_States_(DoS_ECA_Color_Standard).svg.png"
                        alt="English"
                        className="ml-2"
                      />
                      <p className="text-sm">{t('english') || 'English'}</p>
                    </div>
                  </div>
                )}
              </li>
            </ul>
          </div>

          {/* User account */}
          <div className="flex justify-end text-sm xl:text-base basis-1/4">
            <div className="group relative flex items-center">
              {!isLogin ? (
                <Link
                  href="/login-register"
                  className="flex items-center hover:text-gray-300 transition-colors"
                >
                  {t('loginRegister')}
                </Link>
              ) : (
                <>
                  <div className="sm:hidden">
                    <Link href="/account" className="text-xl">
                      <IoMdPerson />
                    </Link>
                  </div>
                  <div className="hidden sm:flex">
                    <Link
                      href="#"
                      className="flex items-center hover:text-gray-300 transition-colors"
                    >
                      {t('userAccount')}
                    </Link>
                    <div className="invisible group-hover:visible top-full right-0 z-50 absolute bg-gray-400 opacity-0 group-hover:opacity-100 mt-3 px-5 py-2 rounded-[10px] w-[200px] text-sm transition-all duration-300">
                      <Link
                        href="/user-account"
                        className="block hover:bg-red-400 px-2 py-3 rounded-[10px]"
                      >
                        {t('dashboard')}
                      </Link>
                      <Link
                        href="/user-account/tickets"
                        className="block hover:bg-red-400 px-2 py-3 rounded-[10px]"
                      >
                        {t('myTickets')}
                      </Link>
                      <Link
                        href="/user-account/myCourses"
                        className="block hover:bg-red-400 px-2 py-3 rounded-[10px]"
                      >
                        {t('myCourses')}
                      </Link>
                      <Link
                        href="/user-account/accountDetail"
                        className="block hover:bg-red-400 px-2 py-3 rounded-[10px]"
                      >
                        {t('accountDetails')}
                      </Link>
                      <a
                        onClick={logout}
                        className="block hover:bg-red-400 px-2 py-3 rounded-[10px] cursor-pointer"
                      >
                        {t('logout')}
                      </a>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* Shopping cart */}
            <div className="flex justify-center items-center mr-5 ml-3">
              <Link href="/cart" className="hover:text-gray-300 transition-colors">
                <MdShoppingCartCheckout className="w-[20px] h-[20px]" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default Navbar

