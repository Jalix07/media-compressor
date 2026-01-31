'use client'

import { FaArrowLeft, FaCloudUploadAlt } from 'react-icons/fa'

interface VideoCompressorProps {
  onBack: () => void
}

export default function VideoCompressor({ onBack }: VideoCompressorProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <button
        onClick={onBack}
        className="mb-6 flex items-center text-gray-600 hover:text-gray-900"
      >
        <FaArrowLeft className="mr-2" /> Back
      </button>

      <div className="bg-white rounded-lg shadow-md p-12 text-center">
        <FaCloudUploadAlt className="text-6xl text-gray-400 mx-auto mb-4" />
        <h2 className="text-2xl font-bold mb-4">Video Compression</h2>
        <p className="text-gray-600 mb-6">
          Video compression requires server-side processing with FFmpeg.
          <br />
          This feature will be implemented with Azure Functions backend.
        </p>
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-6 text-left">
          <h3 className="font-bold mb-2">Coming Soon:</h3>
          <ul className="text-sm text-gray-700 space-y-2">
            <li>• MP4, MOV, AVI compression</li>
            <li>• Resolution and bitrate control</li>
            <li>• Format conversion (MP4, WebM, etc.)</li>
            <li>• Batch video processing</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
