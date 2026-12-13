import { ResourceLibraryClient } from '@/components/ResourceLibraryClient';
import { getCoverageStats, LEARNING_RESOURCES } from '@/lib/resources';

export default function ResourcesPage() {
  const stats = getCoverageStats();
  return <ResourceLibraryClient resources={LEARNING_RESOURCES} stats={stats} />;
}
