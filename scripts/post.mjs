import { el, Input } from "./dom.mjs";
import { createProduct, getCategories } from "./api.mjs";
async function initialPage() {
  const handleSubmit = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const data = Object.fromEntries(formData.entries());
    createProduct({
      ...data,
      price: parseInt(data.price),
      quantity: parseInt(data.quantity),
      categoryId: parseInt(data.categoryId),
    }).then((res) => {
      window.location.href = "/index.html";
    });
  };
  const categories = await getCategories();

  const container = el("div", {
    className: "container mt-5",
    children: [
      el("form", {
        events: [{ key: "submit", value: handleSubmit }],
        className: "d-flex flex-column gap-3",
        children: [
          Input({
            id: "name",
            name: "name",
            label: "name",
          }),
          el("select", {
            className: "form-control",
            attributes: [
              { key: "id", value: "categoryId" },
              { key: "name", value: "categoryId" },
              { key: "label", value: "category" },
            ],
            children: categories.map((item) =>
              el("option", {
                attributes: [{ key: "value", value: item.id }],
                innerText: item.name,
              })
            ),
          }),
          Input({
            id: "price",
            name: "price",
            label: "price",
            attributes: [{ key: "type", value: "number" }],
          }),
          Input({
            id: "description",
            name: "description",
            label: "description",
          }),
          Input({
            id: "quantity",
            name: "quantity",
            label: "quantity",
          }),
          el("button", {
            className: "btn btn-primary",
            innerText: "submit",
            attributes: [{ key: "type", value: "submit" }],
          }),
        ],
      }),
    ],
  });

  document.querySelector("main")?.append(container);
}

initialPage();
