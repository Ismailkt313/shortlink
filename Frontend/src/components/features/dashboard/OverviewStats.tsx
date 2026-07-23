import React from 'react';
import { Link2, MousePointerClick, TrendingUp, Zap } from 'lucide-react';
import { StatCard } from '../../common/ui/StatCard';
import type { UrlItem } from '../../../types/url.types';

export interface OverviewStatsProps {
  urls: UrlItem[];
}

export const OverviewStats: React.FC<OverviewStatsProps> = ({ urls }) => {
  const totalLinks = urls.length;
  const totalClicks = urls.reduce((acc, curr) => acc + (curr.clicks || 0), 0);
  const avgClicks = totalLinks > 0 ? (totalClicks / totalLinks).toFixed(1) : '0';

  // Find most clicked link
  const maxClicks = urls.length > 0 ? Math.max(...urls.map((u) => u.clicks || 0)) : 0;

  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))',
        gap: '16px',
        width: '100%',
      }}
    >
      <StatCard
        title="Total Short Links"
        value={totalLinks}
        icon={<Link2 size={20} />}
        subtitle="Shortened URLs created"
        trend={totalLinks > 0 ? `+${totalLinks} total` : undefined}
      />
      <StatCard
        title="Total Click Views"
        value={totalClicks.toLocaleString()}
        icon={<MousePointerClick size={20} />}
        subtitle="Global redirect views"
        trend={totalClicks > 0 ? 'Live tracking' : undefined}
      />
      <StatCard
        title="Avg. Clicks / Link"
        value={avgClicks}
        icon={<TrendingUp size={20} />}
        subtitle="Performance ratio"
        trend={Number(avgClicks) > 0 ? 'High engagement' : undefined}
      />
      <StatCard
        title="Top Link Clicks"
        value={maxClicks}
        icon={<Zap size={20} />}
        subtitle="Peak single-link traffic"
        badgeText="Best Performing"
      />
    </div>
  );
};
