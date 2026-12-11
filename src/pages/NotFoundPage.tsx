import { Compass } from 'lucide-react';
import { EmptyState } from '../components/ui/EmptyState';
import { LinkButton } from '../components/ui/Button';

export default function NotFoundPage() {
  return (
    <>
      <h1 className="sr-only" tabIndex={-1}>
        Sayfa bulunamadı
      </h1>
      <EmptyState
        icon={<Compass size={32} />}
        title="Aradığınız sayfa bulunamadı"
        description="Bağlantı hatalı olabilir ya da sayfa taşınmış olabilir."
        action={
          <LinkButton to="/" variant="primary">
            Ana sayfaya dön
          </LinkButton>
        }
      />
    </>
  );
}
