import React from 'react';
import { Skeleton } from './Skeleton';

export const PageSkeleton: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px', width: '100%' }}>
      {/* Hero Skeleton */}
      <div
        style={{
          padding: '36px 40px',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-xl)',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          minHeight: '220px',
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px', width: '60%' }}>
          <Skeleton width={140} height={24} borderRadius={12} />
          <Skeleton width={320} height={36} borderRadius={8} />
          <Skeleton width={420} height={18} borderRadius={6} />
          <Skeleton width={160} height={44} borderRadius={8} />
        </div>
        <div style={{ width: '320px' }}>
          <Skeleton width="100%" height={140} borderRadius={12} />
        </div>
      </div>

      {/* Primary Action Input Skeleton */}
      <div
        style={{
          padding: '24px',
          background: 'var(--surface)',
          border: '1px solid var(--border)',
          borderRadius: 'var(--radius-xl)',
        }}
      >
        <Skeleton width={200} height={20} borderRadius={6} />
        <div style={{ marginTop: '16px', display: 'flex', gap: '12px' }}>
          <Skeleton width="80%" height={48} borderRadius={12} />
          <Skeleton width="20%" height={48} borderRadius={12} />
        </div>
      </div>

      {/* Metrics Grid Skeleton */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '16px' }}>
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            style={{
              padding: '20px',
              background: 'var(--surface)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-lg)',
              height: '130px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <Skeleton width={100} height={16} />
              <Skeleton width={38} height={38} borderRadius={8} />
            </div>
            <Skeleton width={60} height={28} />
          </div>
        ))}
      </div>
    </div>
  );
};
