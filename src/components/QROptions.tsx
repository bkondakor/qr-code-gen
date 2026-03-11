interface QROptionsValues {
  size: number
  errorCorrection: 'L' | 'M' | 'Q' | 'H'
  darkColor: string
  lightColor: string
}

interface QROptionsProps {
  options: QROptionsValues
  onChange: (options: QROptionsValues) => void
}

const EC_LEVELS: { value: QROptionsValues['errorCorrection']; label: string; desc: string }[] = [
  { value: 'L', label: 'L', desc: 'Low (~7%)' },
  { value: 'M', label: 'M', desc: 'Medium (~15%)' },
  { value: 'Q', label: 'Q', desc: 'Quartile (~25%)' },
  { value: 'H', label: 'H', desc: 'High (~30%)' },
]

export default function QROptions({ options, onChange }: QROptionsProps) {
  const update = (patch: Partial<QROptionsValues>) => onChange({ ...options, ...patch })

  return (
    <div className="space-y-4">
      {/* Size */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">
          Size: {options.size}px
        </label>
        <input
          type="range"
          min={128}
          max={512}
          step={8}
          value={options.size}
          onChange={(e) => update({ size: Number(e.target.value) })}
          className="w-full accent-indigo-600"
        />
        <div className="flex justify-between text-xs text-gray-400">
          <span>128px</span>
          <span>512px</span>
        </div>
      </div>

      {/* Error correction */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-1">Error Correction</label>
        <div className="grid grid-cols-4 gap-1">
          {EC_LEVELS.map((ec) => (
            <button
              key={ec.value}
              onClick={() => update({ errorCorrection: ec.value })}
              className={`py-1.5 rounded text-sm cursor-pointer border transition-colors ${
                options.errorCorrection === ec.value
                  ? 'bg-indigo-600 text-white border-indigo-600'
                  : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
              }`}
              title={ec.desc}
            >
              {ec.label}
              <span className="block text-[10px] opacity-70">{ec.desc}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div className="flex gap-4">
        <div className="flex-1">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Foreground</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={options.darkColor}
              onChange={(e) => update({ darkColor: e.target.value })}
              className="w-8 h-8 rounded border border-gray-300 cursor-pointer"
            />
            <span className="text-xs text-gray-500 font-mono">{options.darkColor}</span>
          </div>
        </div>
        <div className="flex-1">
          <label className="block text-sm font-semibold text-gray-700 mb-1">Background</label>
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={options.lightColor}
              onChange={(e) => update({ lightColor: e.target.value })}
              className="w-8 h-8 rounded border border-gray-300 cursor-pointer"
            />
            <span className="text-xs text-gray-500 font-mono">{options.lightColor}</span>
          </div>
        </div>
      </div>
    </div>
  )
}
