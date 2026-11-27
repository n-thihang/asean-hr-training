import { Breakpoints } from "@constants/*";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
export interface DimesionsReadOnly {
  readonly width?: number;
  readonly height?: number;
}
const isSSR =
  typeof window === "undefined" || !window.navigator || /ServerSideRendering|^Deno\//.test(window.navigator.userAgent);

const isObjectEqual = <TObject>(oldObj: TObject, newObj: TObject, keys: Array<keyof TObject>) =>
  keys.every((key) => oldObj[key] === newObj[key]);

type BreakpointsType = {
  [key: string]: number;
};

type MinMaxBreakpoints = {
  min: { key: string | null; value: number | null };
  max: { key: string | null; value: number | null };
};

/**
 * Gets the key and value of the maximum and minimum breakpoints.
 *
 * @param {BreakpointsType} breakpoints - An object where keys are breakpoint names and values are pixel values.
 * @returns {MinMaxBreakpoints} An object containing the minimum and maximum breakpoint keys and values.
 */
function getMinMaxBreakpoints(breakpoints: BreakpointsType): MinMaxBreakpoints {
  let minKey: string | null = null;
  let minValue: number | null = null;
  let maxKey: string | null = null;
  let maxValue: number | null = null;

  // Iterate over each entry in the breakpoints object
  for (const [key, value] of Object.entries(breakpoints)) {
    if (minValue === null || value < minValue) {
      minValue = value;
      minKey = key;
    }
    if (maxValue === null || value > maxValue) {
      maxValue = value;
      maxKey = key;
    }
  }

  return {
    min: { key: minKey, value: minValue },
    max: { key: maxKey, value: maxValue },
  };
}

export const useIsomorphicLayoutEffect = isSSR ? useEffect : useLayoutEffect;

export const initBreakPoint = (optionBreakpoint: Record<string, number> = Breakpoints) => {
  if (isSSR) return;

  const { innerWidth: width } = window;

  const outerBreakpoint = getMinMaxBreakpoints(optionBreakpoint);

  let newBreakpoint = Object.keys(optionBreakpoint)
    .reverse()
    .find((key) => width >= optionBreakpoint[key]);

  if (outerBreakpoint.min.value !== null && width < outerBreakpoint.min.value) newBreakpoint = "small-outer";
  if (outerBreakpoint.max.value !== null && width > outerBreakpoint.max.value) newBreakpoint = "big-outer";

  return newBreakpoint;
};

export const useResize = (
  optionBreakpoint: Record<string, number> = Breakpoints,
  cb?: (bounds: DimesionsReadOnly) => void,
) => {
  const [bounds, setBounds] = useState<DimesionsReadOnly>({
    width: undefined,
    height: undefined,
  });

  const [breakpoint, setBreakpoint] = useState<keyof typeof optionBreakpoint | undefined>(initBreakPoint(optionBreakpoint) || Object.keys(optionBreakpoint)[0]);

  const prevDimesions = useRef(bounds);

  const handleResize = useCallback(() => {
    const { innerHeight: height, innerWidth: width } = window;
    const newDimensions = {
      height,
      width,
    };

    Object.freeze(newDimensions);
    if (!isObjectEqual(prevDimesions.current, newDimensions, ["width", "height"])) {
      setBounds(newDimensions);

      if (cb) {
        cb(newDimensions);
      }
    }

    const outerBreakpoint = getMinMaxBreakpoints(Breakpoints);

    let newBreakpoint = Object.keys(optionBreakpoint)
      .reverse()
      .find((key) => width >= optionBreakpoint[key]);

    if (outerBreakpoint.min.value !== null && width < outerBreakpoint.min.value) newBreakpoint = "small-outer";
    if (outerBreakpoint.max.value !== null && width > outerBreakpoint.max.value) newBreakpoint = "big-outer";

    setBreakpoint(newBreakpoint);
  }, [cb, optionBreakpoint]);

  useIsomorphicLayoutEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, [handleResize]);

  return { ...bounds, breakpoint };
};
