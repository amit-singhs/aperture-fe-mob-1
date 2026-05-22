import React from 'react';
import Tag from './Tag';
import { AlertSeverity } from '../data';

interface SeverityTagProps {
  severity: AlertSeverity;
  size?: 'sm' | 'md';
}

const severityColor = {
  critical: 'red' as const,
  high: 'red' as const,
  medium: 'amber' as const,
  low: 'blue' as const,
};

const SeverityTag: React.FC<SeverityTagProps> = ({ severity, size = 'sm' }) => {
  return <Tag label={severity} color={severityColor[severity]} size={size} />;
};

export default SeverityTag;
