import * as React from "react";
import { cn } from "@/lib/utils";

type AsTag = keyof React.JSX.IntrinsicElements;

export interface ContainerProps extends React.HTMLAttributes<HTMLElement> {
  as?: AsTag;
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
  const Tag = as as any;
  const classes = [
    `max-w-${maxW}`,
    center ? "mx-auto" : "",
    padded ? "px-4 sm:px-6 lg:px-8" : "",
    className || "",
  ];
  return <Tag className={cn(classes.join(" "))} {...props} />;
}

export interface FlexProps extends React.HTMLAttributes<HTMLElement> {
  as?: AsTag;
  direction?: "row" | "col";
  align?: string;
  justify?: string;
  wrap?: string;
  gap?: number;
}

export function Flex({
  as = "div",
  direction = "row",
  align,
  justify,
  wrap = "nowrap",
  gap,
  className,
  ...props
}: FlexProps) {
  const Tag = as as any;
  const classes = ["flex"];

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
  as?: AsTag;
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
  const Tag = as as any;
  const classes = [
    grow ? "flex-grow" : "",
    shrink ? "flex-shrink" : "",
    basis ? `basis-${basis}` : "",
    className || "",
  ];
  return <Tag className={cn(classes.join(" "))} {...props} />;
}

export interface StackProps extends Omit<FlexProps, "wrap"> {
  gap?: number;
}

export function HStack({
  as = "div",
  gap = 2,
  className,
  ...props
}: StackProps) {
  return (
    <Flex as={as} direction="row" gap={gap} className={className} {...props} />
  );
}

export function VStack({
  as = "div",
  gap = 2,
  className,
  ...props
}: StackProps) {
  return (
    <Flex as={as} direction="col" gap={gap} className={className} {...props} />
  );
}

export function Stack({
  as = "div",
  direction = "col",
  gap = 2,
  className,
  ...props
}: StackProps) {
  return (
    <Flex
      as={as}
      direction={direction}
      gap={gap}
      className={className}
      {...props}
    />
  );
}

export interface GridProps extends React.HTMLAttributes<HTMLElement> {
  as?: AsTag;
  cols?: number;
  gap?: number;
}

export function Grid({
  as = "div",
  cols = 12,
  gap = 4,
  className,
  ...props
}: GridProps) {
  const Tag = as as any;
  const classes = ["grid", `grid-cols-${cols}`, `gap-${gap}`, className || ""];
  return <Tag className={cn(classes.join(" "))} {...props} />;
}

export interface GridItemProps extends React.HTMLAttributes<HTMLElement> {
  as?: AsTag;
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
  const Tag = as as any;
  const classes = [
    colSpan ? `col-span-${colSpan}` : "",
    rowSpan ? `row-span-${rowSpan}` : "",
    className || "",
  ];
  return <Tag className={cn(classes.join(" "))} {...props} />;
}
