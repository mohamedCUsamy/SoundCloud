import Link from "next/link";
import { getPublicProfile } from "@/lib/api/users";
import { Avatar } from "@/components/ui/Avatar";
import { SocialTabs } from "./SocialTabs";

export const dynamic = "force-dynamic";

export default async function SocialLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: { handle: string };
}) {
  const profile = await getPublicProfile(params.handle);

  return (
    <div className="max-w-container mx-auto px-margin-mobile md:px-margin-desktop py-8">
      <Link
        href={`/artist/${profile.username}`}
        className="text-body-md text-text-secondary hover:text-white"
      >
        ← Back to profile
      </Link>

      <div className="mt-6 flex items-center gap-6">
        <Avatar
          src={profile.profile_picture ?? undefined}
          name={profile.display_name}
          size={192}
          className="!w-48 !h-48 border-4 border-surface shadow-xl"
        />
        <div>
          <h1 className="text-3xl font-bold text-white">
            {profile.display_name}
          </h1>
          <span className="text-body-md text-text-secondary">
            @{profile.username}
          </span>
        </div>
      </div>

      <div className="mt-8 border-b border-border">
        <SocialTabs handle={profile.username} />
      </div>

      <div className="py-6">{children}</div>
    </div>
  );
}
