import dayjs from "dayjs";

import updateLocale from "dayjs/plugin/updateLocale";

const fullWeekdays = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const shortWeekdays = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

dayjs.extend(updateLocale);
dayjs.updateLocale("fullWeekdays", {
  weekdays: fullWeekdays,
});

dayjs.updateLocale("shortWeekdays", {
  weekdays: shortWeekdays,
});

export function getFullWeekdays() {
  return dayjs.locale("fullWeekdays");
}

export function getShortWeekdays() {
  return dayjs.locale("shortWeekdays");
}

// export default dayjs;

import "dayjs/locale/en-gb";

// Define the custom locale object
const customLocale = {
  lang: {
    placeholder: "Select date",
    today: "Today",
    format: "YYYY-MM-DD",
    weekStart: 0,
    // You need to include other required properties based on the PickerLocale type
    months: [
      "January",
      "February",
      "March",
      "April",
      "May",
      "June",
      "July",
      "August",
      "September",
      "October",
      "November",
      "December",
    ],
    week: {
      title: "Week",
      range: "Week range",
    },
    weekdays: fullWeekdays, // Use your fullWeekdays array here
    weekdaysShort: shortWeekdays, // Use your shortWeekdays array here
  },
  timePickerLocale: {
    placeholder: "Select time",
  },
};

export default customLocale;
