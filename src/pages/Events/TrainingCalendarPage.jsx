import { SubPageLayout } from '@/components/shared/SubPageLayout';
import { EVENTS_SUBPAGES } from '@/data/subpages/eventsSubpages';

export default function TrainingCalendarPage() {
  return <SubPageLayout page={EVENTS_SUBPAGES.trainingCalendar} />;
}
