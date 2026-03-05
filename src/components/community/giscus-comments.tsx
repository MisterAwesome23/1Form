"use client";

import Giscus from "@giscus/react";
import { useTheme } from "next-themes";

interface GiscusCommentsProps {
  term?: string;
}

export function GiscusComments({ term }: GiscusCommentsProps) {
  const { resolvedTheme } = useTheme();

  return (
    <Giscus
      repo="MisterAwesome23/1Form"
      repoId="R_kgDORdj15g"
      category="General"
      categoryId="DIC_kwDORdj15s4C3nLD"
      mapping={term ? "specific" : "pathname"}
      term={term}
      reactionsEnabled="1"
      emitMetadata="0"
      inputPosition="top"
      theme={resolvedTheme === "dark" ? "dark" : "light"}
      lang="en"
      loading="lazy"
    />
  );
}
