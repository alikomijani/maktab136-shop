import { getBaseUrl } from "./utils.mjs";

export async function getProducts({ q = "", page = 1, limit = 8 }) {
  const response = await fetch(
    getBaseUrl(`products?_expand=category&q=${q}&_page=${page}&_limit=${limit}`)
  );
  const data = await response.json();
  return {
    list: data,
    total: parseInt(response.headers.get("x-total-count") || ""),
  };
}
