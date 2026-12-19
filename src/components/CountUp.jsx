import { useRef } from "react";
import { useCountUp } from "../hooks.js";

/** Number that counts up when visible. Renders the final value for no-JS / reduced motion. */
export default function CountUp({ to }) {
  const ref = useRef(null);
  useCountUp(ref, to);
  return <span ref={ref}>{to}</span>;
}
