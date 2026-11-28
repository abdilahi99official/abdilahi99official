import type { Metadata } from "next";

/** Shared identity and metadata for the Developer OS application. */
export const siteConfig = {
  name: "Developer OS",
  description: "A focused workspace for software development.",
} as const;

/** Metadata consumed by the root App Router layout. */
export const siteMetadata: Metadata = {
  title: siteConfig.name,
  description: siteConfig.description,
};
