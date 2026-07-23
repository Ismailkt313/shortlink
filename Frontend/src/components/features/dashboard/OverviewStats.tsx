import React from 'react';
import { Link2, MousePointerClick, TrendingUp } from 'lucide-react';
import { StatCard } from '../../common/ui/StatCard';
import type { UrlItem } from '../../../types/url.types';

export interface OverviewStatsProps {
  urls: UrlItem[];
}

export const OverviewStats: React.FC<OverviewStatsProps> = ({ urls }) => {
  const totalLinks = urls.length;
  const totalClicks = urls.reduce((acc, curr) => acc + (curr.clicks || 0), 0);
  const avgClicks = totalLinks > 0 ? (totalClicks / totalLinks).toFixed(1) : '0';

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px', marginBottom: '28px' }}>
      <StatCard
        title="Total Short Links"
        value={totalLinks}
        icon={<Link2 size={24} />}
        subtitle="Active links created"
      />
      <StatCard
        title="Total Click Views"
        value={totalClicks}
        icon={<MousePointerClick size={24} />}
        subtitle="Total link engagements"
      />
      <StatCard
        title="Avg. Clicks / Link"
        value={avgClicks}
        icon={<TrendingUp size={24} />}
        subtitle="Average link performance"
      />
    </div>
  );
};
