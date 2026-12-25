// Shows the folio app (running on Modal) at folio.mandalmanish.com.
// Every request, WebSocket calls included, is passed through unchanged.
const UPSTREAM = "https://manishmandal192--folio.us-east.modal.run";

export default {
  async fetch(request) {
    const url = new URL(request.url);
    const target = new URL(url.pathname + url.search, UPSTREAM);
    return fetch(new Request(target, request));
  },
};
