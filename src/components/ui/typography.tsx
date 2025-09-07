import * as React from "react";
import { cn } from "@/lib/utils";

const WEIGHTS = {
  thin: "font-thin",
  extralight: "font-extralight",
  light: "font-light",
  normal: "font-normal",
  medium: "font-medium",
  semibold: "font-semibold",
  bold: "font-bold",
  extrabold: "font-extrabold",
  black: "font-black",
} as const;

const VARIANTS = {
  h1: {
    cls: "scroll-m-20 text-4xl tracking-tight lg:text-5xl",
    tag: "h1",
    weight: "extrabold",
  },
  h2: {
    cls: "scroll-m-20 text-3xl tracking-tight",
    tag: "h2",
    weight: "semibold",
  },
  h3: {
    cls: "scroll-m-20 text-2xl tracking-tight",
    tag: "h3",
    weight: "semibold",
  },
  h4: {
    cls: "scroll-m-20 text-xl tracking-tight",
    tag: "h4",
    weight: "semibold",
  },
  h5: {
    cls: "text-lg",
    tag: "h5",
    weight: "semibold",
  },
  h6: {
    cls: "text-base",
    tag: "h6",
    weight: "semibold",
  },
  subtitle1: {
    cls: "text-base text-muted-foreground",
    tag: "p",
    weight: "normal",
  },
  subtitle2: {
    cls: "text-sm text-muted-foreground",
    tag: "p",
    weight: "normal",
  },
  body1: {
    cls: "text-base leading-7",
    tag: "p",
    weight: "normal",
  },
  body2: {
    cls: "text-sm leading-6",
    tag: "p",
    weight: "normal",
  },
  button: {
    cls: "text-sm uppercase",
    tag: "span",
    weight: "medium",
  },
  caption: {
    cls: "text-xs text-muted-foreground",
    tag: "span",
    weight: "normal",
  },
  overline: {
    cls: "text-xs uppercase tracking-wider text-muted-foreground",
    tag: "span",
    weight: "medium",
  },
} as const;

type Variant = keyof typeof VARIANTS;
type Weight = keyof typeof WEIGHTS;
type TextTags =
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "h5"
  | "h6"
  | "p"
  | "span"
  | "strong"
  | "em"
  | "small"
  | "label";

interface TypographyProps extends React.HTMLAttributes<HTMLElement> {
  variant?: Variant;
  as?: TextTags;
  weight?: Weight;
}

export function Typography({
  variant = "body1",
  as,
  weight,
  className,
  children,
  ...props
}: TypographyProps) {
  const v = VARIANTS[variant];
  const Tag = (as ?? v.tag) as TextTags;
  const w = weight ?? v.weight;

  return (
    <Tag className={cn(v.cls, WEIGHTS[w], className)} {...props}>
      {children}
    </Tag>
  );
}
