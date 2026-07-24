import React from 'react';
import { Link2, MousePointerClick, TrendingUp, Plus, ShieldCheck } from 'lucide-react';
import { Button } from '../../common/ui/Button';
import './WorkspaceHeader.css';

export interface WorkspaceHeaderProps {
  totalUrls: number;
  totalClicks: number;
  avgClicks: string;
  onCreateClick: () => void;
}

export const WorkspaceHeader: React.FC<WorkspaceHeaderProps> = ({
  totalUrls,
  totalClicks,
  avgClicks,
  onCreateClick,
}) => {
  return (
    <div className="workspace-header ui-surface">
      <div className="workspace-header__main">
        <div className="workspace-header__titles">
          <div className="workspace-header__badge">
            <ShieldCheck size={13} />
            <span>Workspace Links</span>
          </div>
          <h1 className="workspace-header__title">My Short Links</h1>
          <p className="workspace-header__subtitle">
            Manage, organize, and monitor performance metrics for all shortened URLs from one centralized workspace.
          </p>
        </div>

        <div className="workspace-header__action">
          <Button variant="primary" size="md" onClick={onCreateClick} leftIcon={<Plus size={16} />}>
            Create Short Link
          </Button>
        </div>
      </div>

      <div className="workspace-header__stats-grid">
        <div className="workspace-stat-pill">
          <div className="workspace-stat-pill__icon">
            <Link2 size={15} />
          </div>
          <div>
            <div className="workspace-stat-pill__val tabular-nums">{totalUrls}</div>
            <div className="workspace-stat-pill__lbl">Total Links</div>
          </div>
        </div>

        <div className="workspace-stat-pill">
          <div className="workspace-stat-pill__icon workspace-stat-pill__icon--green">
            <ShieldCheck size={15} />
          </div>
          <div>
            <div className="workspace-stat-pill__val tabular-nums">{totalUrls}</div>
            <div className="workspace-stat-pill__lbl">Active Links</div>
          </div>
        </div>

        <div className="workspace-stat-pill">
          <div className="workspace-stat-pill__icon workspace-stat-pill__icon--blue">
            <MousePointerClick size={15} />
          </div>
          <div>
            <div className="workspace-stat-pill__val tabular-nums">{totalClicks}</div>
            <div className="workspace-stat-pill__lbl">Total Clicks</div>
          </div>
        </div>

        <div className="workspace-stat-pill">
          <div className="workspace-stat-pill__icon workspace-stat-pill__icon--purple">
            <TrendingUp size={15} />
          </div>
          <div>
            <div className="workspace-stat-pill__val tabular-nums">{avgClicks}</div>
            <div className="workspace-stat-pill__lbl">Avg CTR / Link</div>
          </div>
        </div>
      </div>
    </div>
  );
};
