import {
  HiBold,
  HiItalic,
  HiBars3BottomLeft,
  HiBars3,
  HiBars3BottomRight,
} from 'react-icons/hi2'

export interface TextStyle {
  fontSize: number
  fontFamily: string
  bold: boolean
  italic: boolean
  color: string
  align: 'left' | 'center' | 'right'
}

interface TextStyleEditorProps {
  label: string
  style: TextStyle
  onChange: (style: TextStyle) => void
}

const FONT_FAMILIES = [
  'Arial',
  'Helvetica',
  'Georgia',
  'Times New Roman',
  'Courier New',
  'Verdana',
  'system-ui',
]

export default function TextStyleEditor({ label, style, onChange }: TextStyleEditorProps) {
  const update = (patch: Partial<TextStyle>) => onChange({ ...style, ...patch })

  const toggleBtn = (active: boolean) =>
    `p-1.5 rounded cursor-pointer border ${
      active
        ? 'bg-indigo-600 text-white border-indigo-600'
        : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
    }`

  return (
    <div className="space-y-2">
      <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">{label}</span>

      <div className="flex flex-wrap items-center gap-2">
        {/* Font family */}
        <select
          value={style.fontFamily}
          onChange={(e) => update({ fontFamily: e.target.value })}
          className="text-sm border border-gray-300 rounded px-2 py-1 bg-white text-gray-800"
        >
          {FONT_FAMILIES.map((f) => (
            <option key={f} value={f}>
              {f}
            </option>
          ))}
        </select>

        {/* Font size */}
        <div className="flex items-center gap-1">
          <input
            type="range"
            min={12}
            max={48}
            value={style.fontSize}
            onChange={(e) => update({ fontSize: Number(e.target.value) })}
            className="w-20 accent-indigo-600"
          />
          <span className="text-xs text-gray-500 w-8">{style.fontSize}px</span>
        </div>

        {/* Bold */}
        <button className={toggleBtn(style.bold)} onClick={() => update({ bold: !style.bold })}>
          <HiBold className="w-4 h-4" />
        </button>

        {/* Italic */}
        <button className={toggleBtn(style.italic)} onClick={() => update({ italic: !style.italic })}>
          <HiItalic className="w-4 h-4" />
        </button>

        {/* Color */}
        <input
          type="color"
          value={style.color}
          onChange={(e) => update({ color: e.target.value })}
          className="w-7 h-7 rounded border border-gray-300 cursor-pointer"
        />

        {/* Alignment */}
        <div className="flex border border-gray-300 rounded overflow-hidden">
          <button
            className={`p-1.5 cursor-pointer ${style.align === 'left' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
            onClick={() => update({ align: 'left' })}
          >
            <HiBars3BottomLeft className="w-4 h-4" />
          </button>
          <button
            className={`p-1.5 cursor-pointer border-x border-gray-300 ${style.align === 'center' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
            onClick={() => update({ align: 'center' })}
          >
            <HiBars3 className="w-4 h-4" />
          </button>
          <button
            className={`p-1.5 cursor-pointer ${style.align === 'right' ? 'bg-indigo-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'}`}
            onClick={() => update({ align: 'right' })}
          >
            <HiBars3BottomRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  )
}
