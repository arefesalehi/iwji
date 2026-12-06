import React from 'react'
import SideBar from '../templates/user-account/SideBar'

const UserPanelLayout = ({ children }) => {
  return (
    <div className="bg-gray-100 min-h-screen h-auto">
      <div className="mx-auto px-3 sm:px-5 lg:px-0 max-w-7xl">
        <div className="flex md:flex-row flex-col gap-4 md:gap-6 pb-10 md:pb-20 w-full h-auto">
          <div className="w-full md:w-1/4 md:shrink-0">
            <SideBar />
          </div>
          <div className="w-full min-w-0 md:flex-1">
            <div className="bg-white m-auto mt-2 md:mt-20 pb-8 md:pb-20 rounded-[20px] w-full min-h-64 h-auto text-sm lg:text-base overflow-hidden">
              {children}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default UserPanelLayout
