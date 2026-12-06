

import UserPanelLayout from '@/components/layouts/UserPanelLayout';
import CourseBox from '@/components/modules/CourseBox';
import TitleComponent from '@/components/templates/user-account/TitleComponent';
import React from 'react';
import { authUser } from '@/utils/serverHelpers';
import courseRegistrationModel from '@/models/courseRegisteration';
import courseModel from '@/models/course'
import Link from 'next/link';
const page = async () => {
  const user = await authUser();
  console.log('user account user==>', user);

  const courseRegisteration = await courseRegistrationModel
    .find({ userId: user._id })
    .populate('courseId',
    ); 

  console.log('courseRegisteration==>', JSON.stringify(courseRegisteration, null, 2));



  return (
    <UserPanelLayout>
      <TitleComponent title="دوره های من" />
      
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 px-4 sm:px-6 lg:px-10 gap-4 sm:gap-5">
        {courseRegisteration.map((course) =>

          <CourseBox
            key={course._id}
            name={course.courseId?.name || 'نام دوره موجود نیست'}
            description={course.courseId?.description}
            href={course.courseId?.href}
            shortName={course.courseId.shortName}
          />
        )
        }
      </div>

    </UserPanelLayout>
  );
};

export default page;
