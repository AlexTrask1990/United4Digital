"use client";

import dynamic from "next/dynamic";
import { LottieProps } from "react-lottie";

// lottie-web touches `document` on import; Node 21+ has a global `navigator`, so it thinks it runs
// in a browser and crashes the prerender. Load it only in the browser.
const LottiePlayer = dynamic(() => import("react-lottie"), { ssr: false });

// react-lottie's defaultProps are lost behind next/dynamic, so pass them explicitly.
const DEFAULT_PROPS = {
  eventListeners: [],
  isStopped: false,
  isPaused: false,
  speed: 1,
  ariaRole: "button",
  ariaLabel: "animation",
  isClickToPauseDisabled: false,
  title: "",
};

export default function Lottie(props: LottieProps) {
  return <LottiePlayer {...DEFAULT_PROPS} {...props} />;
}
