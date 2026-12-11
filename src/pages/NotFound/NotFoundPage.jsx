import { Link } from 'react-router-dom';
import { PageScaffold } from '@/components/shared/PageScaffold';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/routes';

export default function NotFoundPage() {
  return (
    <PageScaffold
      title="Page Not Found"
      routeLabel="404"
      description="The requested page could not be found."
    >
      <div className="pt-2">
        <Button asChild>
          <Link to={ROUTES.HOME}>Return to Home</Link>
        </Button>
      </div>
    </PageScaffold>
  );
}
