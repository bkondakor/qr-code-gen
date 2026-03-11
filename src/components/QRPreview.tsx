import type { TextStyle } from '../types';
import { useQRContext } from '../context/QRContext';
import { useQRCode } from '../hooks/useQRCode';
import DownloadButton from './DownloadButton';
import PrintButton from './PrintButton';

function textStyleToCSS(style: TextStyle): React.CSSProperties {
  return {
    fontSize: `${style.fontSize}px`,
    fontFamily: style.fontFamily,
    fontWeight: style.bold ? 'bold' : 'normal',
    fontStyle: style.italic ? 'italic' : 'normal',
    color: style.color,
    textAlign: style.align,
  };
}

export default function QRPreview() {
  const { config } = useQRContext();
  const { qrDataURL, qrSVG, isLoading, error } = useQRCode(config);

  const svgDataURL = qrSVG
    ? `data:image/svg+xml;charset=utf-8,${encodeURIComponent(qrSVG)}`
    : undefined;

  return (
    <div className="flex flex-col items-center gap-6">
      <div id="qr-printable" className="flex flex-col items-center gap-2 p-6">
        {config.title && (
          <div data-print-title style={textStyleToCSS(config.titleStyle)} className="w-full">
            {config.title}
          </div>
        )}

        <div className="relative">
          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-white/80 rounded-lg">
              <div className="w-6 h-6 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin" />
            </div>
          )}
          {error && <div className="text-red-500 text-sm p-4">{error}</div>}
          {qrDataURL ? (
            <img src={qrDataURL} alt="QR Code" className="max-w-full rounded" />
          ) : (
            !isLoading && !error && (
              <div className="w-64 h-64 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center text-gray-400 text-sm text-center px-4">
                Enter data to generate QR code
              </div>
            )
          )}
        </div>

        {config.label && (
          <div data-print-label style={textStyleToCSS(config.labelStyle)} className="w-full">
            {config.label}
          </div>
        )}
      </div>

      {qrDataURL && (
        <div className="flex gap-3 print:hidden">
          <DownloadButton dataURL={qrDataURL} svgDataURL={svgDataURL} />
          <PrintButton />
        </div>
      )}
    </div>
  );
}
