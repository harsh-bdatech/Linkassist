export const gtmPageView = (props = {}) => {
  return window.dataLayer?.push({
    event: "page_view",
    url: window.location.href,
    ...props,
  });
};

export const sendGTMEvent = (eventData) => {
  return window.dataLayer?.push(eventData);
};
