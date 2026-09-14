import { createElement, Fragment, type ReactNode } from "react";

type ContentListContextProps = {
  field?: string;
  children?: ReactNode;
};

export function ContentListContext({
  children,
}: ContentListContextProps) {
  return createElement(Fragment, null, children);
}
