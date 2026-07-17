import { notFound } from "next/navigation";
import { PortfolioPage } from "@/components/portfolio-page";
import type { ProfileKey } from "@/data/portfolio";

const profileKeys: ProfileKey[] = ["qa", "ai", "dev"];

export function generateStaticParams() {
  return profileKeys.map((profile) => ({ profile }));
}

export default async function ProfileRoute({
  params,
}: {
  params: Promise<{ profile: string }>;
}) {
  const { profile } = await params;
  if (!profileKeys.includes(profile as ProfileKey)) notFound();
  return <PortfolioPage profileKey={profile as ProfileKey} />;
}
