
import UserPanelLayout from '@/components/layouts/UserPanelLayout'
import ClassInfo from '@/components/templates/user-account/ClassInfo'
import React from 'react'
import courseRegistrationModel from '@/models/courseRegisteration'


const page = async () => {

    const registerCourse = await courseRegistrationModel.find({}).populate('courseId')


    return (
        <>
            <UserPanelLayout>
                <div className="bg-white m-auto px-2 sm:px-4 rounded-lg w-full min-w-0">

                    <ClassInfo registerCourse={JSON.parse(JSON.stringify(registerCourse))} />

                </div>
            </UserPanelLayout>

        </>
    )
}

export default page
