import dayjs from "dayjs";
import relativeTime from "dayjs/plugin/relativeTime";
import utc from "dayjs/plugin/utc";

dayjs.extend(relativeTime);
dayjs.extend(utc);

export function formatTimeAgo(date: Date | string | number): string {
  const d = new Date(date);
  const offset = d.getTimezoneOffset();
  const correctedDate = new Date(d.getTime() + offset * 60 * 1000);

  return dayjs(correctedDate).fromNow();
}

export function formatMemberCount(count: number): string {
  if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
  if (count >= 1000) return `${(count / 1000).toFixed(0)}K`;
  return count.toString();
}

export function parseMemberCount(countStr: string): number {
  const str = countStr.toUpperCase().trim();
  if (str.endsWith("M")) {
    return parseFloat(str.replace("M", "")) * 1000000;
  }
  if (str.endsWith("K")) {
    return parseFloat(str.replace("K", "")) * 1000;
  }
  return parseInt(str.replace(/,/g, ""), 10);
}

// Professional color palette for community avatars
const communityColors = [
  { bg: "hsl(221 83% 53%)", text: "white" },      // Blue
  { bg: "hsl(262 83% 58%)", text: "white" },      // Purple
  { bg: "hsl(199 89% 48%)", text: "white" },      // Cyan
  { bg: "hsl(152 69% 42%)", text: "white" },      // Emerald
  { bg: "hsl(25 95% 53%)", text: "white" },       // Orange
  { bg: "hsl(350 69% 52%)", text: "white" },      // Rose
  { bg: "hsl(271 80% 50%)", text: "white" },      // Violet
  { bg: "hsl(187 85% 43%)", text: "white" },      // Teal
  { bg: "hsl(45 93% 47%)", text: "hsl(24 10% 10%)" }, // Amber (dark text)
  { bg: "hsl(340 75% 50%)", text: "white" },      // Pink
];

export function getCommunityColor(name: string): { bg: string; text: string } {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return communityColors[hash % communityColors.length];
}
