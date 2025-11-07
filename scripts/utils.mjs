export function getSearchParam(key) {
  const search = window.location.search;
  const searchParam = new URLSearchParams(search);
  const value = searchParam.get(key);
  return value;
}

export function getBaseUrl(url) {
  return "http://localhost:3000/" + url;
}
