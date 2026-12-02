interface PageMetadata {
  meta: Array<
    { title: string } | { name: string; content: string } | { property: string; content: string }
  >;
}
export function pageHead(title: string, description: string, image?: string): PageMetadata {
  return {
    meta: [
      { title: `${title} | Luvana — Love life.` },
      { name: "description", content: description },
      { property: "og:title", content: `${title} | Luvana` },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...(image?.startsWith("https://") === true
        ? [
            { property: "og:image", content: image },
            { name: "twitter:image", content: image },
          ]
        : []),
    ],
  };
}
