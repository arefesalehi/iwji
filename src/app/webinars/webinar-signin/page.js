import WebinarForm from '@/components/templates/webinars/WebinarForm'
import { authUser } from '@/utils/serverHelpers'
import React from 'react'

const page = async() => {
   const user = await authUser()
  return (
    <>
    
    <WebinarForm   user={JSON.parse(JSON.stringify(user))} />

    </>
  )
}

export default page