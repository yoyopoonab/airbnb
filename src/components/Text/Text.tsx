import { forwardRef } from "react";
import type { ReactNode, Ref } from "react";
import "./Text.css";

export type TextAs = "span" | "p" | "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
export type TextSize = "micro" | "body-xs" | "body-sm" | "body-md" | "body-lg" | "body-xl" | "body-2xl" | "header";
export type TextWeight = "regular" | "medium" | "semibold";
export type TextDecoration = "none" | "underline";
export type TextTone = "default" | "secondary";

export interface TextProps {
  /** The text to show. Give headings meaningful text. */
  children: ReactNode;
  /** Meaning in the document (which HTML tag is used, such as a paragraph or a heading). Independent of the visual preset. */
  as?: TextAs;
  /** Font size from Figma typography styles. */
  size?: TextSize;
  /** Font weight. */
  weight?: TextWeight;
  /** Text decoration (underline). */
  decoration?: TextDecoration;
  /** Semantic color of the text. */
  tone?: TextTone;
  id?: string;
  lang?: string;
  dir?: "ltr" | "rtl" | "auto";
}

/** Single source for static text and native headings. Supports all Figma typography styles. */
export const Text = forwardRef<HTMLElement, TextProps>(function Text(
  { children, as = "span", size = "body-lg", weight = "regular", decoration = "none", tone = "default", id, lang, dir },
  ref,
) {
  const Tag = as;
  const classes = [
    "ds-text",
    `ds-text--${size}`,
    `ds-text--${weight}`,
    decoration === "underline" && "ds-text--underline",
    `ds-text--${tone}`,
  ]
    .filter(Boolean)
    .join(" ");
  
  return (
    <Tag ref={ref as Ref<HTMLParagraphElement>} id={id} lang={lang} dir={dir}
      className={classes} data-testid="ds-text">
      {children}
    </Tag>
  );
});
