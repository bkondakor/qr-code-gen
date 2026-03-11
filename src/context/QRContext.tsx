import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { QRConfig, QRType, QROptions, TextStyle } from '../types';

const defaultTextStyle: TextStyle = {
  fontSize: 16,
  fontFamily: 'sans-serif',
  bold: false,
  italic: false,
  color: '#000000',
  align: 'center',
};

const defaultConfig: QRConfig = {
  type: 'url',
  data: '',
  options: {
    size: 300,
    errorCorrection: 'M',
    darkColor: '#000000',
    lightColor: '#ffffff',
  },
  title: '',
  label: '',
  titleStyle: { ...defaultTextStyle, fontSize: 20, bold: true },
  labelStyle: { ...defaultTextStyle, fontSize: 14 },
};

interface QRContextValue {
  config: QRConfig;
  setType: (type: QRType) => void;
  setData: (data: unknown) => void;
  setOptions: (options: QROptions) => void;
  setTitle: (title: string) => void;
  setLabel: (label: string) => void;
  setTitleStyle: (style: TextStyle) => void;
  setLabelStyle: (style: TextStyle) => void;
  reset: () => void;
}

const QRContext = createContext<QRContextValue | null>(null);

export function QRProvider({ children }: { children: ReactNode }) {
  const [config, setConfig] = useState<QRConfig>(defaultConfig);

  const setType = useCallback((type: QRType) => {
    setConfig(prev => ({ ...prev, type, data: '' }));
  }, []);

  const setData = useCallback((data: unknown) => {
    setConfig(prev => ({ ...prev, data }));
  }, []);

  const setOptions = useCallback((options: QROptions) => {
    setConfig(prev => ({ ...prev, options }));
  }, []);

  const setTitle = useCallback((title: string) => {
    setConfig(prev => ({ ...prev, title }));
  }, []);

  const setLabel = useCallback((label: string) => {
    setConfig(prev => ({ ...prev, label }));
  }, []);

  const setTitleStyle = useCallback((titleStyle: TextStyle) => {
    setConfig(prev => ({ ...prev, titleStyle }));
  }, []);

  const setLabelStyle = useCallback((labelStyle: TextStyle) => {
    setConfig(prev => ({ ...prev, labelStyle }));
  }, []);

  const reset = useCallback(() => {
    setConfig(defaultConfig);
  }, []);

  return (
    <QRContext.Provider
      value={{ config, setType, setData, setOptions, setTitle, setLabel, setTitleStyle, setLabelStyle, reset }}
    >
      {children}
    </QRContext.Provider>
  );
}

export function useQRContext() {
  const ctx = useContext(QRContext);
  if (!ctx) throw new Error('useQRContext must be used within QRProvider');
  return ctx;
}
