import type { Dayjs } from "dayjs";

export const GetListData = (date: Dayjs) => {
  const events: Record<number, { type: string; content: string }[]> = {
    8: [
      { type: "warning", content: "This is warning event." },
      { type: "success", content: "This is usual event." },
    ],
    10: [
      { type: "warning", content: "This is warning event." },
      { type: "success", content: "This is usual event." },
      { type: "error", content: "This is error event." },
    ],
    15: [
      { type: "warning", content: "This is warning event" },
      { type: "success", content: "This is very long usual event......" },
      { type: "error", content: "This is error event 1." },
      { type: "error", content: "This is error event 2." },
      { type: "error", content: "This is error event 3." },
      { type: "error", content: "This is error event 4." },
    ],
  };
  return events[date.date()] || [];
};
