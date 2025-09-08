import * as React from "react";
import { cn } from "@/lib/utils";

type BlockTag =
  | "div"
  | "section"
  | "main"
  | "header"
  | "footer"
  | "nav"
  | "aside"
  | "article"
  | "ul"
  | "li"
  | "form"
  | "span";

type AlignItems = "start" | "center" | "end" | "stretch" | "baseline";
type JustifyContent =
  | "start"
  | "center"
  | "end"
  | "between"
  | "around"
  | "evenly";
type FlexWrap = "nowrap" | "wrap" | "wrap-reverse";

export interface ContainerProps extends React.HTMLAttributes<HTMLElement> {
  as?: BlockTag;
  maxW?: string;
  padded?: boolean;
  center?: boolean;
}

export function Container({
  as = "div",
  maxW = "7xl",
  padded = true,
  center = true,
  className,
  ...props
}: ContainerProps) {
  const Tag: React.ElementType = as;
  const classes = [
    `max-w-${maxW}`,
    center ? "mx-auto" : "",
    padded ? "px-6" : "",
    className || "",
  ];
  return <Tag className={cn(classes.join(" "))} {...props} />;
}

export interface FlexProps extends React.HTMLAttributes<HTMLElement> {
  as?: BlockTag;
  direction?: "row" | "col";
  align?: AlignItems;
  justify?: JustifyContent;
  wrap?: FlexWrap;
  gap?: number;
}

export function Flex({
  as = "div",
  direction = "col",
  align,
  justify,
  wrap = "nowrap",
  gap = 6,
  className,
  ...props
}: FlexProps) {
  const Tag: React.ElementType = as;
  const classes = ["flex", "w-full"];

  classes.push(direction === "col" ? "flex-col" : "flex-row");

  if (wrap === "wrap") classes.push("flex-wrap");
  else if (wrap === "wrap-reverse") classes.push("flex-wrap-reverse");
  else classes.push("flex-nowrap");

  if (align) classes.push(`items-${align}`);
  if (justify) classes.push(`justify-${justify}`);
  if (typeof gap === "number") classes.push(`gap-${gap}`);
  if (className) classes.push(className);

  return <Tag className={cn(classes.join(" "))} {...props} />;
}

export interface FlexItemProps extends React.HTMLAttributes<HTMLElement> {
  as?: BlockTag;
  grow?: boolean;
  shrink?: boolean;
  basis?: string;
}

export function FlexItem({
  as = "div",
  grow,
  shrink,
  basis,
  className,
  ...props
}: FlexItemProps) {
  const Tag: React.ElementType = as;
  const classes = [
    grow ? "flex-grow" : "",
    shrink ? "flex-shrink" : "",
    basis ? `basis-${basis}` : "",
    "w-full",
    className || "",
  ];
  return <Tag className={cn(classes.join(" "))} {...props} />;
}

export interface StackProps extends Omit<FlexProps, "wrap"> {
  gap?: number;
}

export function FlexRow({
  as = "div",
  gap = 6,
  className,
  ...props
}: StackProps) {
  return (
    <Flex as={as} direction="row" gap={gap} className={className} {...props} />
  );
}

export function FlexCol({
  as = "div",
  gap = 6,
  className,
  ...props
}: StackProps) {
  return (
    <Flex as={as} direction="col" gap={gap} className={className} {...props} />
  );
}

export interface GridProps extends React.HTMLAttributes<HTMLElement> {
  as?: BlockTag;
  cols?: string;
  gap?: number;
}

export function Grid({
  as = "div",
  cols = "grid-cols-12",
  gap = 6,
  className,
  ...props
}: GridProps) {
  const Tag: React.ElementType = as;
  const classes = ["grid", `gap-${gap}`, cols, className || ""];
  return <Tag className={cn(classes.join(" "))} {...props} />;
}

export interface GridItemProps extends React.HTMLAttributes<HTMLElement> {
  as?: BlockTag;
  colSpan?: number;
  rowSpan?: number;
}

export function GridItem({
  as = "div",
  colSpan,
  rowSpan,
  className,
  ...props
}: GridItemProps) {
  const Tag: React.ElementType = as;
  const classes = [
    colSpan ? `col-span-${colSpan}` : "",
    rowSpan ? `row-span-${rowSpan}` : "",
    "min-h-1",
    className || "",
  ];
  return <Tag className={cn(classes.join(" "))} {...props} />;
}
