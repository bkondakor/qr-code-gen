import TextStyleEditor, { type TextStyle } from './TextStyleEditor'

interface TitleLabelEditorProps {
  title: string
  label: string
  titleStyle: TextStyle
  labelStyle: TextStyle
  onTitleChange: (title: string) => void
  onLabelChange: (label: string) => void
  onTitleStyleChange: (style: TextStyle) => void
  onLabelStyleChange: (style: TextStyle) => void
}

function toInlineStyle(style: TextStyle): React.CSSProperties {
  return {
    fontSize: `${style.fontSize}px`,
    fontFamily: style.fontFamily,
    fontWeight: style.bold ? 'bold' : 'normal',
    fontStyle: style.italic ? 'italic' : 'normal',
    color: style.color,
    textAlign: style.align,
  }
}

export default function TitleLabelEditor({
  title,
  label,
  titleStyle,
  labelStyle,
  onTitleChange,
  onLabelChange,
  onTitleStyleChange,
  onLabelStyleChange,
}: TitleLabelEditorProps) {
  return (
    <div className="space-y-6">
      {/* Title */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-gray-700">Title</label>
        <input
          type="text"
          value={title}
          onChange={(e) => onTitleChange(e.target.value)}
          placeholder="Enter title..."
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <TextStyleEditor label="Title Style" style={titleStyle} onChange={onTitleStyleChange} />
      </div>

      {/* Label */}
      <div className="space-y-2">
        <label className="block text-sm font-semibold text-gray-700">Label</label>
        <input
          type="text"
          value={label}
          onChange={(e) => onLabelChange(e.target.value)}
          placeholder="Enter label..."
          className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <TextStyleEditor label="Label Style" style={labelStyle} onChange={onLabelStyleChange} />
      </div>

      {/* Preview */}
      {(title || label) && (
        <div className="border border-dashed border-gray-300 rounded-lg p-4 bg-gray-50">
          <span className="text-xs text-gray-400 uppercase tracking-wide mb-2 block">Preview</span>
          {title && <div style={toInlineStyle(titleStyle)}>{title}</div>}
          <div className="h-16 flex items-center justify-center text-gray-300 text-xs">[QR Code]</div>
          {label && <div style={toInlineStyle(labelStyle)}>{label}</div>}
        </div>
      )}
    </div>
  )
}
