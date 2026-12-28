import { SubPageLayout } from '@/components/shared/SubPageLayout';
import { KNOWLEDGE_SUBPAGES } from '@/data/subpages/knowledgeSubpages';

export default function BlogsExpertArticlesPage() {
  return <SubPageLayout page={KNOWLEDGE_SUBPAGES.blogsArticles} />;
}
