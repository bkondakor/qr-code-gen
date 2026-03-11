import { useState, useRef, useEffect } from 'react'
import { HiArrowDownTray, HiChevronDown } from 'react-icons/hi2'

interface DownloadButtonProps {
  dataURL: string
  svgDataURL?: string
  filename?: string
}

export default function DownloadButton({
  dataURL,
  svgDataURL,
  filename = 'qrcode',
}: DownloadButtonProps) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const download = (url: string, ext: string) => {
    const a = document.createElement('a')
    a.href = url
    a.download = `${filename}.${ext}`
    a.click()
    setOpen(false)
  }

  return (
    <div ref={ref} className="relative inline-block">
      <div className="flex">
        <button
          onClick={() => download(dataURL, 'png')}
          className={`inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 text-white
                     hover:bg-emerald-700 transition-colors cursor-pointer text-sm font-medium ${svgDataURL ? 'rounded-l-lg' : 'rounded-lg'}`}
        >
          <HiArrowDownTray className="w-4 h-4" />
          Download PNG
        </button>
        {svgDataURL && (
          <button
            onClick={() => setOpen(!open)}
            className="px-2 py-2 bg-emerald-700 text-white rounded-r-lg
                       hover:bg-emerald-800 transition-colors cursor-pointer border-l border-emerald-500"
          >
            <HiChevronDown className="w-4 h-4" />
          </button>
        )}
      </div>

      {open && svgDataURL && (
        <div className="absolute right-0 mt-1 bg-white border border-gray-200 rounded-lg shadow-lg z-10">
          <button
            onClick={() => download(svgDataURL, 'svg')}
            className="w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100
                       cursor-pointer whitespace-nowrap rounded-lg"
          >
            Download SVG
          </button>
        </div>
      )}
    </div>
  )
}
