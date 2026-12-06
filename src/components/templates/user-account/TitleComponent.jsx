import React from 'react'

const TitleComponent = ({ title }) => {
  return (
    <>
      <h1 className="px-4 sm:px-6 lg:px-10 py-6 sm:py-8 font-bold text-red-800 text-lg sm:text-xl break-words">{title}</h1>
    </>
  )
}

export default TitleComponent
