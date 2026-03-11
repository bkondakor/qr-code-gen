import { QRProvider } from './context/QRContext';
import QRForm from './components/QRForm';
import QRPreview from './components/QRPreview';
import './index.css';
import './styles/print.css';

export default function App() {
  return (
    <QRProvider>
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4 print:hidden">
          <div className="max-w-7xl mx-auto">
            <h1 className="text-2xl font-bold text-gray-900">QR Code Generator</h1>
            <p className="text-sm text-gray-500 mt-0.5">Generate QR codes for URLs, contacts, WiFi, events, and more</p>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 lg:gap-8">
            <div className="lg:col-span-3 bg-white rounded-xl shadow-sm border border-gray-200 p-5 sm:p-6">
              <QRForm />
            </div>
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-5 sm:p-6 lg:sticky lg:top-6">
                <h2 className="text-sm font-semibold text-gray-700 mb-4 print:hidden">Preview</h2>
                <QRPreview />
              </div>
            </div>
          </div>
        </main>
      </div>
    </QRProvider>
  );
}
