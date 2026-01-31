'use client'

import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { motion } from 'framer-motion'
import { FaCloudUploadAlt, FaDownload, FaTrash, FaArrowLeft } from 'react-icons/fa'
import imageCompression from 'browser-image-compression'
import JSZip from 'jszip'
import { saveAs } from 'file-saver'

interface CompressedImage {
  original: File
  compressed: Blob | null
  originalSize: number
  compressedSize: number
  savings: number
  preview: string
  status: 'processing' | 'completed' | 'error'
}

interface ImageCompressorProps {
  onBack: () => void
}

export default function ImageCompressor({ onBack }: ImageCompressorProps) {
  const [images, setImages] = useState<CompressedImage[]>([])
  const [quality, setQuality] = useState(0.8)
  const [maxSizeMB, setMaxSizeMB] = useState(1)

  const onDrop = useCallback(async (acceptedFiles: File[]) => {
    const newImages: CompressedImage[] = acceptedFiles.map((file) => ({
      original: file,
      compressed: null,
      originalSize: file.size,
      compressedSize: 0,
      savings: 0,
      preview: URL.createObjectURL(file),
      status: 'processing' as const,
    }))

    setImages((prev) => [...prev, ...newImages])

    // Compress each image
    for (let i = 0; i < acceptedFiles.length; i++) {
      try {
        const options = {
          maxSizeMB,
          maxWidthOrHeight: 1920,
          useWebWorker: true,
          initialQuality: quality,
        }

        const compressedBlob = await imageCompression(acceptedFiles[i], options)
        const savings = ((1 - compressedBlob.size / acceptedFiles[i].size) * 100).toFixed(1)

        setImages((prev) =>
          prev.map((img, idx) =>
            idx === prev.length - acceptedFiles.length + i
              ? {
                  ...img,
                  compressed: compressedBlob,
                  compressedSize: compressedBlob.size,
                  savings: parseFloat(savings),
                  status: 'completed' as const,
                }
              : img
          )
        )
      } catch (error) {
        console.error('Compression error:', error)
        setImages((prev) =>
          prev.map((img, idx) =>
            idx === prev.length - acceptedFiles.length + i
              ? { ...img, status: 'error' as const }
              : img
          )
        )
      }
    }
  }, [quality, maxSizeMB])

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.webp', '.gif'],
    },
  })

  const downloadImage = (image: CompressedImage, index: number) => {
    if (image.compressed) {
      const fileName = `compressed_${image.original.name}`
      saveAs(image.compressed, fileName)
    }
  }

  const downloadAll = async () => {
    const zip = new JSZip()
    
    images.forEach((image, index) => {
      if (image.compressed) {
        zip.file(`compressed_${image.original.name}`, image.compressed)
      }
    })

    const content = await zip.generateAsync({ type: 'blob' })
    saveAs(content, 'compressed_images.zip')
  }

  const formatBytes = (bytes: number): string => {
    if (bytes === 0) return '0 Bytes'
    const k = 1024
    const sizes = ['Bytes', 'KB', 'MB', 'GB']
    const i = Math.floor(Math.log(bytes) / Math.log(k))
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i]
  }

  const totalSavings = images.reduce((acc, img) => acc + (img.originalSize - img.compressedSize), 0)
  const completedCount = images.filter((img) => img.status === 'completed').length

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <button
        onClick={onBack}
        className="mb-6 flex items-center text-gray-600 hover:text-gray-900"
      >
        <FaArrowLeft className="mr-2" /> Back
      </button>

      {/* Settings */}
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-bold mb-4">Compression Settings</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Quality: {Math.round(quality * 100)}%
            </label>
            <input
              type="range"
              min="0.1"
              max="1"
              step="0.1"
              value={quality}
              onChange={(e) => setQuality(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Max Size: {maxSizeMB} MB
            </label>
            <input
              type="range"
              min="0.1"
              max="5"
              step="0.1"
              value={maxSizeMB}
              onChange={(e) => setMaxSizeMB(parseFloat(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Upload Zone */}
      <div
        {...getRootProps()}
        className={`border-4 border-dashed rounded-lg p-12 text-center cursor-pointer transition-colors ${
          isDragActive
            ? 'border-blue-500 bg-blue-50'
            : 'border-gray-300 bg-white hover:border-blue-400'
        }`}
      >
        <input {...getInputProps()} />
        <FaCloudUploadAlt className="text-6xl text-gray-400 mx-auto mb-4" />
        {isDragActive ? (
          <p className="text-lg font-medium text-blue-600">Drop images here...</p>
        ) : (
          <div>
            <p className="text-lg font-medium text-gray-700 mb-2">
              Drag & drop images here, or click to select
            </p>
            <p className="text-sm text-gray-500">
              Supports: PNG, JPG, JPEG, WebP, GIF
            </p>
          </div>
        )}
      </div>

      {/* Results */}
      {images.length > 0 && (
        <div className="mt-8">
          <div className="bg-white rounded-lg shadow-md p-6 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <h3 className="text-xl font-bold mb-2">Results</h3>
                <p className="text-gray-600">
                  {completedCount} of {images.length} images compressed • Saved {formatBytes(totalSavings)}
                </p>
              </div>
              {completedCount > 1 && (
                <button
                  onClick={downloadAll}
                  className="bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 flex items-center"
                >
                  <FaDownload className="mr-2" /> Download All (ZIP)
                </button>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-lg shadow-md overflow-hidden"
              >
                <div className="aspect-video bg-gray-100 relative">
                  <img
                    src={image.preview}
                    alt={image.original.name}
                    className="w-full h-full object-cover"
                  />
                  {image.status === 'processing' && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <div className="animate-spin rounded-full h-12 w-12 border-4 border-white border-t-transparent"></div>
                    </div>
                  )}
                  {image.status === 'completed' && (
                    <div className="absolute top-2 right-2 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                      -{image.savings}%
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <p className="font-medium text-sm truncate mb-2">{image.original.name}</p>
                  <div className="text-xs text-gray-600 space-y-1">
                    <div className="flex justify-between">
                      <span>Original:</span>
                      <span className="font-medium">{formatBytes(image.originalSize)}</span>
                    </div>
                    {image.status === 'completed' && (
                      <>
                        <div className="flex justify-between">
                          <span>Compressed:</span>
                          <span className="font-medium text-green-600">
                            {formatBytes(image.compressedSize)}
                          </span>
                        </div>
                        <button
                          onClick={() => downloadImage(image, index)}
                          className="w-full mt-3 bg-blue-600 text-white py-2 rounded hover:bg-blue-700 flex items-center justify-center"
                        >
                          <FaDownload className="mr-2" /> Download
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
