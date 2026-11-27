import type { Dayjs } from "dayjs";

export const getMonthData = (date: Dayjs): number | undefined => {
  return date.month() === 8 ? 1394 : undefined;
};
