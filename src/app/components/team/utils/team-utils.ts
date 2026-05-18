/**
 * Utility functions for Team components
 */

import { resolveImageUrl } from '../../../utils/resolveImageUrl';

export function getTeamMemberImageUrl(imageUrl?: string, index: number = 0): string {
  if (imageUrl) {
    return resolveImageUrl(imageUrl, 'below');
  }
  // Fallback to Unsplash with index-based variation
  return resolveImageUrl(
    `https://images.unsplash.com/photo-${1500000000000 + index * 100000000}?w=400&h=500&fit=crop&q=80`,
    'below'
  );
}

