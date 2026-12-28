import { SubPageLayout } from '@/components/shared/SubPageLayout';
import { GET_INVOLVED_SUBPAGES } from '@/data/subpages/getInvolvedSubpages';

export default function PartnerParticipatePage() {
  return <SubPageLayout page={GET_INVOLVED_SUBPAGES.partnerParticipate} />;
}
