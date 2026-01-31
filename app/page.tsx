'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaImage, FaVideo, FaCompressAlt, FaCheck } from 'react-icons/fa'
import ImageCompressor from '@/components/ImageCompressor'
import VideoCompressor from '@/components/VideoCompressor'
import Stats from '@/components/Stats'

export default function Home() {
  const [mode, setMode] = useState<'image' | 'video' | null>(null)

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-pink-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              <FaCompressAlt className="inline-block mr-2 text-purple-600" />
              Media Compressor
            </h1>
            <a 
              href="https://github.com/Jalix07/media-compressor" 
              target="_blank"
              className="text-sm text-gray-600 hover:text-gray-900"
            >
              GitHub
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      {!mode && (
        <div className="max-w-6xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h2 className="text-5xl font-extrabold text-gray-900 mb-6">
              Compress Images & Videos
              <br />
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Up to 90% Smaller
              </span>
            </h2>
            <p className="text-xl text-gray-600 mb-12">
              Free online compressor. No sign-up. Batch processing. Instant download.
            </p>

            {/* Mode Selection */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setMode('image')}
                className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow"
              >
                <FaImage className="text-6xl text-blue-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-3">Compress Images</h3>
                <p className="text-gray-600 mb-4">
                  PNG, JPG, JPEG, WebP, GIF
                </p>
                <ul className="text-left text-sm text-gray-600 space-y-2">
                  <li className="flex items-center">
                    <FaCheck className="text-green-500 mr-2" /> Batch processing
                  </li>
                  <li className="flex items-center">
                    <FaCheck className="text-green-500 mr-2" /> Preserve quality
                  </li>
                  <li className="flex items-center">
                    <FaCheck className="text-green-500 mr-2" /> Up to 90% reduction
                  </li>
                </ul>
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setMode('video')}
                className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-shadow"
              >
                <FaVideo className="text-6xl text-purple-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold mb-3">Compress Videos</h3>
                <p className="text-gray-600 mb-4">
                  MP4, MOV, AVI, WebM
                </p>
                <ul className="text-left text-sm text-gray-600 space-y-2">
                  <li className="flex items-center">
                    <FaCheck className="text-green-500 mr-2" /> Reduce file size
                  </li>
                  <li className="flex items-center">
                    <FaCheck className="text-green-500 mr-2" /> Keep resolution
                  </li>
                  <li className="flex items-center">
                    <FaCheck className="text-green-500 mr-2" /> Fast processing
                  </li>
                </ul>
              </motion.button>
            </div>

            {/* Features */}
            <Stats />
          </motion.div>
        </div>
      )}

      {/* Image Compressor */}
      {mode === 'image' && (
        <ImageCompressor onBack={() => setMode(null)} />
      )}

      {/* Video Compressor */}
      {mode === 'video' && (
        <VideoCompressor onBack={() => setMode(null)} />
      )}

      {/* Footer */}
      <footer className="bg-white mt-16">
        <div className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
          <div className="text-center text-gray-600">
            <p className="mb-2">© 2026 Media Compressor. Free forever.</p>
            <p className="text-sm">
              All processing happens in your browser. Your files never leave your device.
            </p>
          </div>
        </div>
      </footer>
    </main>
  )
}
