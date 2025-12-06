import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import { User, currentUser } from "@/lib/data";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const parseDistance = (distance: string) => {
  if (typeof distance !== 'string') return Infinity;
  const match = distance.match(/(\d+(\.\d+)?)/);
  return match ? parseFloat(match[1]) : Infinity;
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