import Link from "next/link";
import { getFeed } from "@/lib/api/feed";
import { MOCK_ARTISTS } from "@/lib/api/mock/tracks";
import { GenreCard, BuzzingCard, ArtistFollowRow, SidebarCard } from "./HomeBits";
import { Icon } from "@/components/ui/Icon";
import { formatCount } from "@/lib/utils/format";

export const dynamic = "force-dynamic";

const GENRES = ["Electronic", "Hip-Hop & Rap", "Pop", "Folk", "Rock", "Indie"];
const BUZZING = ["Rock", "Mexico", "Electronic", "Metal"];

export default async function HomePage() {
  const feed = await getFeed();

  return (
    <div className="max-w-container mx-auto px-margin-mobile md:px-margin-desktop py-10 flex flex-col lg:flex-row gap-12">
      {/* Left content */}
      <div className="flex-1 min-w-0">
        {/* Trending by genre */}
        <section className="mb-12">
          <div className="flex justify-between items-baseline mb-6">
            <h2 className="text-display-lg text-on-surface">Trending by genre</h2>
          </div>
          <div className="flex overflow-x-auto gap-5 hide-scrollbar pb-2">
            {feed.items.slice(0, 6).map((t, i) => (
              <GenreCard
                key={t.track_id}
                track={t}
                label={GENRES[i % GENRES.length]}
              />
            ))}
          </div>
        </section>

        {/* Artists to watch out for */}
        <section className="mb-12">
          <div className="flex justify-between items-baseline mb-6">
            <h2 className="text-display-lg text-on-surface">
              Artists to watch out for
            </h2>
          </div>
          <div className="flex overflow-x-auto gap-5 hide-scrollbar pb-2">
            {MOCK_ARTISTS.map((a, i) => (
              <BuzzingCard
                key={a.user_id}
                username={a.username}
                tagline={BUZZING[i % BUZZING.length]}
              />
            ))}
          </div>
        </section>
      </div>

      {/* Right sidebar */}
      <aside className="lg:w-[300px] shrink-0 flex flex-col gap-8 lg:border-l lg:border-border lg:pl-6">
        <SidebarCard title="ARTIST TOOLS">
          <div className="grid grid-cols-4 gap-2 mb-4">
            {[
              { icon: "bolt", label: "Amplify" },
              { icon: "swap_horiz", label: "Replace" },
              { icon: "language", label: "Distribute" },
              { icon: "content_cut", label: "Master" },
            ].map((t) => (
              <div
                key={t.label}
                className="aspect-square bg-surface-container-high border border-border rounded-md flex flex-col items-center justify-center gap-1 hover:bg-surface-bright transition-colors cursor-pointer relative"
              >
                <Icon name={t.icon} size={20} className="text-on-surface" />
                <span className="text-[10px] text-on-surface">{t.label}</span>
                <div className="absolute top-1 right-1 w-1.5 h-1.5 bg-link-blue rounded-full" />
              </div>
            ))}
          </div>
          <div className="p-4 rounded-md border border-white/5 bg-[#2b223d] flex items-center gap-3 cursor-pointer hover:brightness-110">
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center shrink-0">
              <Icon name="add" size={18} filled className="text-white" />
            </div>
            <p className="text-body-sm font-semibold text-white leading-tight">
              Unlock Artist tools from EGP 29.99/month.
            </p>
          </div>
        </SidebarCard>

        <SidebarCard
          title="ARTISTS YOU SHOULD FOLLOW"
          action={<button className="text-body-sm text-text-secondary hover:text-white">Refresh list</button>}
        >
          <div className="space-y-5">
            {MOCK_ARTISTS.slice(0, 3).map((a) => (
              <ArtistFollowRow
                key={a.user_id}
                username={a.username}
                displayName={a.display_name}
                followers={a.follower_count}
                tracks={Math.floor(a.follower_count / 1000)}
              />
            ))}
          </div>
        </SidebarCard>

        <SidebarCard title="GO MOBILE">
          <div className="flex flex-col gap-2">
            <button className="bg-black border border-white/20 rounded-md px-4 py-2 flex items-center gap-3 hover:bg-surface-container">
              <Icon name="phone_iphone" size={24} className="text-white" />
              <div className="text-left leading-tight">
                <p className="text-[8px] text-text-secondary uppercase">Download on the</p>
                <p className="text-body-md text-white font-bold">App Store</p>
              </div>
            </button>
            <button className="bg-black border border-white/20 rounded-md px-4 py-2 flex items-center gap-3 hover:bg-surface-container">
              <Icon name="play_arrow" size={24} className="text-white" />
              <div className="text-left leading-tight">
                <p className="text-[8px] text-text-secondary uppercase">Get it on</p>
                <p className="text-body-md text-white font-bold">Google Play</p>
              </div>
            </button>
          </div>
        </SidebarCard>

        <div className="flex flex-wrap gap-x-2 gap-y-1 text-[11px] text-text-secondary">
          {["Legal", "Privacy", "Cookies", "Imprint", "Charts"].map((l, i, arr) => (
            <span key={l} className="contents">
              <Link href="#" className="hover:underline">{l}</Link>
              {i < arr.length - 1 && <span>•</span>}
            </span>
          ))}
          <p className="w-full mt-2">Language: English (US) · {formatCount(feed.items.length)} feed items</p>
        </div>
      </aside>
    </div>
  );
}
