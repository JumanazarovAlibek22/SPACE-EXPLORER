import { Component } from 'react';

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        this.props.fallback || (
          <div className="flex h-full min-h-[300px] w-full items-center justify-center rounded-2xl border border-[#38BDF8]/20 bg-[#080D1B] p-6 text-center text-sm text-[#94A3B8]">
            <div>
              <p className="font-semibold text-[#F8FAFC]">3D Viewport Unavailable</p>
              <p className="mt-1">Your device or browser could not initialize WebGL for this scene.</p>
            </div>
          </div>
        )
      );
    }
    return this.props.children;
  }
}
