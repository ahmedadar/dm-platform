import { Component, type ReactNode } from 'react';
import { TriangleAlert } from 'lucide-react';
import { EmptyState } from '../ui/EmptyState';
import { Button } from '../ui/Button';

interface State {
  failed: boolean;
}

/** Sayfa modülü yüklenemezse veya render sırasında hata olursa kullanıcıya düzgün bir ekran gösterir. */
export class ErrorBoundary extends Component<{ children: ReactNode }, State> {
  state: State = { failed: false };

  static getDerivedStateFromError(): State {
    return { failed: true };
  }

  render() {
    if (!this.state.failed) return this.props.children;
    return (
      <EmptyState
        icon={<TriangleAlert size={32} />}
        title="Sayfa yüklenemedi"
        description="Beklenmeyen bir hata oluştu. Sayfayı yenilemeyi deneyin."
        action={<Button variant="primary" onClick={() => window.location.reload()}>Yenile</Button>}
      />
    );
  }
}
