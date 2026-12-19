import { createContext, useContext } from "react";

export const RouterContext = createContext({ path: "/", navigate: () => {} });
export const useRouter = () => useContext(RouterContext);

/** Internal link: handles "/impressum", "/#kurs", "#kurs" without a full reload. */
export default function Link({ href, onClick, children, ...rest }) {
  const { navigate } = useRouter();
  const handle = (e) => {
    onClick?.(e);
    if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    navigate(href);
  };
  return <a href={href} onClick={handle} {...rest}>{children}</a>;
}
