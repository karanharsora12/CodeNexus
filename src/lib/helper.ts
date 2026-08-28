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
