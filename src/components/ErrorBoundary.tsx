import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryProps {
  children: ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
  public state: ErrorBoundaryState = { hasError: false };

  public static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  public componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('Studio Moein render error:', error, info);
  }

  private handleReload = () => {
    window.location.hash = '#/intro';
    window.location.reload();
  };

  public render() {
    if (this.state.hasError) {
      return (
        <div
          dir="rtl"
          className="min-h-screen bg-studio-dark text-on-studio-dark flex items-center justify-center p-gutter-lg font-body"
        >
          <div className="max-w-md w-full rounded-xl bg-dark-surface-container border border-dark-outline-variant p-gutter-xl text-center flex flex-col items-center gap-gutter-md shadow-2xl">
            <h1 className="font-headline text-headline-md text-on-studio-dark">
              مشکلی در بارگذاری صفحه پیش آمد
            </h1>
            <p className="font-body text-body-md text-dark-on-surface-variant">
              لطفاً صفحه را دوباره بارگذاری کنید تا استودیو معین بدون خطا اجرا شود.
            </p>
            <button
              type="button"
              onClick={this.handleReload}
              className="px-gutter-xl py-gutter-sm rounded-full bg-dark-primary text-dark-on-primary font-label text-label-lg hover:opacity-90 transition-opacity"
            >
              بارگذاری مجدد
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
