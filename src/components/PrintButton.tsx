import { HiPrinter } from 'react-icons/hi2'

export default function PrintButton() {
  return (
    <button
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg
                 hover:bg-indigo-700 transition-colors cursor-pointer text-sm font-medium"
    >
      <HiPrinter className="w-4 h-4" />
      Print
    </button>
  )
}
