/**
 * @constant {Object} Breakpoints
 * @property {number} xs - The breakpoint for extra small screens (480px).
 * @property {number} sm - The breakpoint for small screens (576px).
 * @property {number} md - The breakpoint for medium screens (768px).
 * @property {number} lg - The breakpoint for large screens (992px).
 * @property {number} xl - The breakpoint for extra large screens (1200px).
 * @property {number} xxl - The breakpoint for extra extra large screens (1600px).
 * @property {number} xxxl - The breakpoint for extra extra extra large screens (1980px).

 * This object holds the standard breakpoints used for responsive design in the application.
 * Each property represents a breakpoint value in pixels, used to apply different styles
 * depending on the viewport width.
 */
export const Breakpoints = {
  xs: 480,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
  xxl: 1600,
  xxxl: 1980,
} as const;
