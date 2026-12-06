'use client'
import React, { useState } from 'react'
import { IoIosSend } from 'react-icons/io'
import swal from 'sweetalert'
const CreateTicket = ({ departments }) => {
  const [title, setTitle] = useState('')
  const [department, setDepartment] = useState('')
  const [body, setBody] = useState('')
  const [file, setFile] = useState('')

  const sendTicket = async () => {
    if (!title || !department || !body) {
      alert('لطفاً همه فیلدها را پر کنید')
      return
    }

    const formData = new FormData()
    formData.append('title', title)
    formData.append('department', department)
    formData.append('body', body)
    if (file) formData.append('file', file)

    const res = await fetch('/api/tickets', {
      method: 'POST',
      body: formData,
    })

    const data = await res.json()
    if (res.ok) {
      swal({
        title: 'تیکت شما با موفقیت ثبت شد',
        icon: 'success',
        buttons: 'ok',
      })
    }
  }

  return (
    <div className="px-4 sm:px-6 lg:px-10 text-sm">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 sm:mt-8 mb-3 w-full">
        <div className="min-w-0">
          <label htmlFor="" className="font-bold text-gray-600">
            {' '}
            موضوع تیکت
          </label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="موضوع تیکت"
            className="bg-gray-100 mt-3 px-3 border border-gray-200 rounded w-full h-11"
          />
        </div>
        <div className="min-w-0">
          <label htmlFor="" className="font-bold text-gray-600">
            دپارتمان را انتخاب نمایید :
          </label>

          <select
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            className="bg-gray-100 mt-3 mb-3 px-3 border border-gray-200 rounded w-full h-11"
          >
            <option className="bg-white text-black" value={-1}>
              دپارتمان مورد نظر را انتخاب نمایید
            </option>
            {departments.map((department) => {
              return (
                <option
                  key={department._id}
                  className="bg-white text-black"
                  value={department._id}
                >
                  {department.title}
                </option>
              )
            })}
          </select>
        </div>
      </div>

      <div className="mt-3 mb-3 w-full">
        <label htmlFor="" className="font-bold text-gray-600">
          محتوای تیکت را وارد نمایید:
        </label>
        <textarea
          value={body}
          onChange={(e) => setBody(e.target.value)}
          className="bg-gray-100 mt-3 px-3 py-2 border border-gray-200 rounded w-full min-h-[160px] sm:min-h-[200px]"
        />
      </div>

      <div className="flex flex-col justify-center items-center bg-white mt-3 mb-3 p-4 border-2 border-gray-200 border-dotted rounded w-full min-h-[120px] text-center">
        <div className="flex flex-col justify-center items-center gap-1 max-w-full">
          <p>حداکثر اندازه :6 مگابایت</p>
          <p>فرمت های مجاز: jpg,jpeg, png,jpeg, rar, zip</p>
          <input type="file" onChange={(e) => setFile(e.target.files[0])} className="max-w-full text-xs sm:text-sm" />
        </div>
      </div>

      <button
        onClick={sendTicket}
        className="flex justify-center items-center bg-[#02693a] px-5 py-3 rounded text-white w-full sm:w-auto"
      >
        <IoIosSend />
        <p className="mr-1">ارسال تیکت</p>
      </button>
    </div>
  )
}

export default CreateTicket
