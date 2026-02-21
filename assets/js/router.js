import { renderGallery, renderGameDetail } from './views.js';

export function router() {
  const hash = location.hash;

  if (!hash || hash === "#/") {
    renderGallery();
    return;
  }

  const [, route, id] = hash.split("/");

  if (route === "game") {
    renderGameDetail(Number(id));
  }
}