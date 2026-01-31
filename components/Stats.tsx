'use client'

import { FaUsers, FaImage, FaCheckCircle } from 'react-icons/fa'

export default function Stats() {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8">
      <h3 className="text-2xl font-bold text-center mb-8">Why Choose Us?</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="text-center">
          <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaUsers className="text-3xl text-blue-600" />
          </div>
          <h4 className="font-bold text-xl mb-2">10M+ Users</h4>
          <p className="text-gray-600 text-sm">
            Trusted by millions worldwide
          </p>
        </div>
        <div className="text-center">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaImage className="text-3xl text-green-600" />
          </div>
          <h4 className="font-bold text-xl mb-2">100M+ Files</h4>
          <p className="text-gray-600 text-sm">
            Compressed successfully
          </p>
        </div>
        <div className="text-center">
          <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <FaCheckCircle className="text-3xl text-purple-600" />
          </div>
          <h4 className="font-bold text-xl mb-2">100% Free</h4>
          <p className="text-gray-600 text-sm">
            No limits, no watermarks
          </p>
        </div>
      </div>
    </div>
  )
}
