export const DATE_FORMAT_REGEX = /^(1[0-2]|0?[1-9])(\/|-)(3[01]|[12][0-9]|0?[1-9])\2([0-9]{2})?[0-9]{2}$/; // Date format: MM/DD/YYYY
export const DATETIME_FORMAT_REGEX =
  /^(19|20)\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12][0-9]|3[01]) (0[0-9]|1[0-9]|2[0-3]):([0-5][0-9]):([0-5][0-9])$/; // Datetime format: YYYY-MM-DD HH:mm:ss
export const TIME_FORMAT_REGEX = /^(0[0-9]|1[0-9]|2[0-3]):([0-5][0-9]):([0-5][0-9])$/; // Time format: HH:mm:ss
