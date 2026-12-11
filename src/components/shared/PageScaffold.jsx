import { Section } from '@/components/layout/Section';
import { Container } from '@/components/layout/Container';
import { Heading, Text } from '@/components/ui/Typography';
import { useDocumentTitle } from '@/hooks/useDocumentTitle';

/**
 * Minimal structural route scaffold used during Phase 01 setup.
 * Full page designs and verified content will be implemented in later phases.
 */
export function PageScaffold({ title, routeLabel, description, children }) {
  useDocumentTitle(title, description);

  return (
    <Section>
      <Container className="space-y-4">
        <Text variant="caption">{routeLabel}</Text>
        <Heading as="h1" variant="h1">
          {title}
        </Heading>
        {description && <Text variant="lead">{description}</Text>}
        {children}
      </Container>
    </Section>
  );
}
