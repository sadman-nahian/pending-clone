import { ResponseEntry } from "@/types/events";

//
// ─── Helper ─────────────────────────────────────────────
//
const responseMatchesTime = (guestResponse: string | string[], time: string): boolean => {
    if (Array.isArray(guestResponse)) {
        // iterate for match
        return guestResponse.some(response => response === time);
    }
    // Handle the case when guestResponse is a single string
    return guestResponse === time;
};

// Helper to iterate same date, multiple responses
export const isSameId = (id1: string | string[] | undefined, id2: string | string[] | undefined): boolean => {
    if (!id1 || !id2) return false;
    return id1.toString().trim() === id2.toString().trim();
};

// VIP check
export const isVipGuest = (guest: ResponseEntry): boolean => guest.vip_flag > 1;

// VIP Tally for each date
export const countVipsForTime = (
  responses: ResponseEntry[],
  time: string
): number =>
  responses.filter((r) => {
    return responseMatchesTime(r.guest_response, time) && isVipGuest(r);
  }).length;

// count total responses
export const countTotalForTime = (
  responses: ResponseEntry[],
  time: string
): number =>
  responses.filter((r) => {
    return responseMatchesTime(r.guest_response, time);
  }).length;

// Calculate recommended using VIPs, highest total if tie
export const calculateRecommendedTime = (
  eventTimes: string[],
  eventResponses: ResponseEntry[]
): string => {
  if (eventResponses.length === 0) return "";

  return eventTimes.reduce((bestTime, currentTime) => {
    const currentVipCount = countVipsForTime(eventResponses, currentTime);
    const bestVipCount = countVipsForTime(eventResponses, bestTime);

    if (currentVipCount > bestVipCount) {
      return currentTime;
    } else if (currentVipCount === bestVipCount) {
      const currentTotalCount = countTotalForTime(eventResponses, currentTime);
      const bestTotalCount = countTotalForTime(eventResponses, bestTime);
      return currentTotalCount > bestTotalCount ? currentTime : bestTime;
    } else {
      return bestTime;
    }
  }, eventTimes[0] || "");
};
