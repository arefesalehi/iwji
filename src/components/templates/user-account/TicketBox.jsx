import React from 'react'
import { IoIosArrowRoundBack } from 'react-icons/io'
import TicketBoxDetail from './TicketBoxDetail'
import { HiMiniDocumentText } from 'react-icons/hi2'
import { FaClipboardList } from 'react-icons/fa6'
import { IoTimeSharp } from 'react-icons/io5'
import { HiArrowPath } from 'react-icons/hi2'
import { FaCircle } from 'react-icons/fa'
import Link from 'next/link'

const TicketBox = ({ tickets }) => {
  return (
    <>
      {tickets.map((ticket) => {
        return (
          <div
            key={ticket._id}
            className="flex flex-col justify-between mx-4 sm:mx-6 lg:mx-10 mb-4 p-3 sm:p-4 border-2 border-gray-200 rounded-[10px] min-h-[120px] text-sm gap-3"
          >
            <div className="flex justify-between">
              <p className="flex items-center min-w-0 mr-2 sm:mr-5 pt-1">
                <FaCircle className="w-[10px] h-[10px]" />{' '}
                <span className="mr-2 break-words">{ticket.title}</span>
              </p>

              <Link
                href={`/user-account/tickets/answer/${ticket._id}`}
                className="flex items-center m-2 p-2 border-2 border-gray-200 rounded-[10px] text-xs"
              >
                {' '}
                مشاهده جزئیات <IoIosArrowRoundBack />
              </Link>
            </div>

            <div className="flex flex-wrap gap-y-2">
              <TicketBoxDetail
                icon={<HiMiniDocumentText />}
                title="شماره تیکت"
                desc={ticket._id.slice(20, 24)}
              />
              <TicketBoxDetail
                icon={<FaClipboardList />}
                title=" دپارتمان"
                desc={`${ticket.department.title}`}
              />
              <TicketBoxDetail
                icon={<IoTimeSharp />}
                title="زمان"
                desc={`${new Date(ticket.createdAt).toLocaleDateString(
                  'FA-IR',
                )}`}
              />
              <TicketBoxDetail
                icon={<HiArrowPath />}
                title=" وضعیت"
                desc={`${ticket.hasAnswer ? 'پاسخ داده شده' : ' بدون پاسخ'} `}
                padding
              />
            </div>
          </div>
        )
      })}
    </>
  )
}

export default TicketBox
