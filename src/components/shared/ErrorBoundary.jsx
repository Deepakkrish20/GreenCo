import { Component } from 'react';
import { ErrorState } from './ErrorState';

/**
 * React Error Boundary to catch runtime rendering failures gracefully.
 */
export class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
    this.handleReset = this.handleReset.bind(this);
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo);
  }

  handleReset() {
    this.setState({ hasError: false });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="container py-16">
          <ErrorState onRetry={this.handleReset} />
        </div>
      );
    }

    return this.props.children;
  }
}
