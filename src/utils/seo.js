export function upsertHeadTag(tagName, selector, attributes) {
  let element = document.head.querySelector(selector);

  if (!element) {
    element = document.createElement(tagName);
    document.head.append(element);
  }

  Object.entries(attributes).forEach(([key, value]) => {
    element.setAttribute(key, value);
  });
}

export function updateStructuredData(content, language, currentUrl, description) {
  let script = document.head.querySelector('script[data-schema="website"]');

  if (!script) {
    script = document.createElement("script");
    script.type = "application/ld+json";
    script.dataset.schema = "website";
    document.head.append(script);
  }

  script.textContent = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: content.brand.name,
    alternateName: content.brand.subtitle,
    url: currentUrl,
    description,
    inLanguage: language,
  });
}

export function getPageMeta(content, routeKey, contactContent) {
  switch (routeKey) {
    case "features":
      return {
        title: `${content.navLabels.features} | ${content.brand.name}`,
        description: content.features.description,
      };
    case "process":
      return {
        title: `${content.navLabels.process} | ${content.brand.name}`,
        description: content.process.description,
      };
    case "menu":
      return {
        title: `${content.navLabels.menu} | ${content.brand.name}`,
        description: content.menu.description,
      };
    case "reviews":
      return {
        title: `${content.navLabels.reviews} | ${content.brand.name}`,
        description: content.reviews.description,
      };
    case "careers":
      return {
        title: `${content.navLabels.careers} | ${content.brand.name}`,
        description: content.careers.description,
      };
    case "contact":
      return {
        title: `${content.navLabels.contact} | ${content.brand.name}`,
        description: contactContent.description,
      };
    case "intro":
    default:
      return {
        title: content.meta.title,
        description: content.meta.description,
      };
  }
}
