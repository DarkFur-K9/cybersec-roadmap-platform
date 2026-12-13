import { notFound } from 'next/navigation';
import { TopicExplorerClient } from '@/components/TopicExplorerClient';
import { TOPICS } from '@/lib/knowledge-data';
import { getCertificationsForTopic, getResourcesForTopic } from '@/lib/resources';

export default async function TopicExplorerPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const topic = TOPICS.find((t) => t.slug === slug);

  if (!topic) {
    notFound();
  }

  const prereqTopics = TOPICS.filter((t) => topic.prerequisites.includes(t.id)).map((t) => ({
    id: t.id,
    title: t.title,
    slug: t.slug,
    level: t.level,
  }));
  const nextTopics = TOPICS.filter((t) => t.prerequisites.includes(topic.id)).map((t) => ({
    id: t.id,
    title: t.title,
    slug: t.slug,
    level: t.level,
  }));
  const resources = getResourcesForTopic(topic.id);
  const certifications = getCertificationsForTopic(topic.branchCode, topic.certifications);

  return (
    <TopicExplorerClient
      topic={topic}
      prereqTopics={prereqTopics}
      nextTopics={nextTopics}
      resources={resources}
      certifications={certifications}
    />
  );
}
