import React from 'react';
import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

type ErrorBoundaryState = { hasError: boolean };

class RootErrorBoundary extends React.Component<React.PropsWithChildren, ErrorBoundaryState> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    // Keep diagnostics in the browser console; never expose implementation
    // details or potentially sensitive runtime values in the visitor UI.
    console.error('Application rendering failed:', error, info.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <main
          role="alert"
          dir="rtl"
          style={{
            minHeight: '100vh',
            padding: '32px 20px',
            background: '#0B0708',
            color: '#F7ECEC',
            fontFamily: 'Vazirmatn, sans-serif',
          }}
        >
          <section style={{ maxWidth: 760, margin: '10vh auto', padding: 24, border: '1px solid #8C0F18', borderRadius: 16, background: '#180C0D' }}>
            <h1 style={{ fontSize: 24, marginBottom: 12 }}>خطا در بارگذاری سایت</h1>
            <p style={{ marginBottom: 20 }}>متأسفانه هنگام نمایش صفحه مشکلی رخ داد. لطفاً دوباره تلاش کنید.</p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              style={{ border: 0, borderRadius: 8, padding: '10px 18px', background: '#8C0F18', color: '#FFFFFF', font: 'inherit', cursor: 'pointer' }}
            >
              بارگذاری مجدد
            </button>
          </section>
        </main>
      );
    }

    return this.props.children;
  }
}

const rootElement = document.getElementById('root');

if (!rootElement) {
  document.body.innerHTML = '<main dir="rtl" role="alert" style="padding:24px;font-family:sans-serif">عنصر اصلی برنامه پیدا نشد. لطفاً صفحه را دوباره بارگذاری کنید.</main>';
} else {
  createRoot(rootElement).render(
    <RootErrorBoundary>
      <App />
    </RootErrorBoundary>
  );
}
