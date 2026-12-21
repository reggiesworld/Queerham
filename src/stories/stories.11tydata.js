export default {
  layout: "story.njk",
  tags: "stories",
  permalink: (data) => `/blogs/news/${data.page.fileSlug}.html`
};
