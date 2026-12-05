export const seo = (title: string, description: string) => ({
  meta: [
    { title: `${title} | E club` },
    { name: "description", content: description },
    { property: "og:title", content: `${title} | E club` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary" },
  ],
});
