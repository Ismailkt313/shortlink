import React from 'react';
import { Check } from 'lucide-react';
import './AuthComponents.css';

export interface FeatureListProps {
  features: string[];
}

export const FeatureList: React.FC<FeatureListProps> = ({ features }) => {
  return (
    <ul className="saas-feature-list">
      {features.map((feature, idx) => (
        <li key={idx} className="saas-feature-item">
          <div className="saas-feature-icon">
            <Check size={14} />
          </div>
          <span>{feature}</span>
        </li>
      ))}
    </ul>
  );
};
