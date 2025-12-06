import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { User, currentUser } from "@/lib/data";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const MI_TO_KM = 1.60934;

export const parseDistance = (distance: string): { value: number; unit: 'km' | 'mi' } => {
  if (typeof distance !== 'string') return { value: Infinity, unit: 'km' };
  
  const valueMatch = distance.match(/(\d+(\.\d+)?)/);
  const value = valueMatch ? parseFloat(valueMatch[1]) : Infinity;

  if (distance.includes('mile') || distance.includes('mi')) {
    return { value, unit: 'mi' };
  }
  
  return { value, unit: 'km' };
};


export const calculateMusicCompatibility = (user: User): number => {
    if (!currentUser || !user) return 0;

    const commonInterests = currentUser.interests.filter(interest => user.interests.includes(interest));
    const commonPlaylists = currentUser.playlists.filter(p1 => user.playlists.some(p2 => p2.name === p1.name));

    const interestScore = (commonInterests.length / Math.max(currentUser.interests.length, 1)) * 70;
    const playlistScore = (commonPlaylists.length / Math.max(currentUser.playlists.length, 1)) * 30;
    
    const totalScore = Math.min(100, Math.round(interestScore + playlistScore));

    return totalScore;
}
