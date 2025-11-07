export function el(
  elementName = "",
  {
    className = "",
    innerText = "",
    children = [],
    attributes = [],
    events = [],
  }
) {
  const element = document.createElement(elementName);
  element.className = className;
  if (innerText) {
    element.innerText = innerText;
  }
  if (children && Array.isArray(children)) {
    element.append(...children);
  }
  attributes.forEach((item) => {
    element.setAttribute(item.key, item.value);
  });
  events.forEach((item) => element.addEventListener(item.key, item.value));
  return element;
}

/**
 * Creates a Bootstrap-style product card element.
 *
 * @param {Object} product - The product data.
 * @param {string} product.name - Product title.
 * @param {string} product.category - Product category.
 * @param {string} product.description - Product description.
 * @param {string} [product.link="#"] - Optional link for the product.
 * @returns {HTMLElement} A complete card element.
 */

export function createProductCard(product) {
  const card = el("div", {
    className: "card",
    children: [
      el("div", {
        className: "card-body",
        children: [
          el("h5", {
            className: "card-title",
            innerText: product.name,
          }),
          el("h6", {
            className: "card-subtitle mb-2 text-body-secondary",
            innerText: product.category.name,
          }),
          el("p", {
            className: "card-text",
            innerText: product.description,
          }),
          el("a", {
            className: "card-link",
            innerText: "خرید کالا",
            attributes: [{ key: "href", value: "#" }],
          }),
        ],
      }),
    ],
  });
  return card;
}
export function Input({ id, name, attributes = [], events = [], label = "" }) {
  const input = el("input", {
    className: "form-control",
    attributes: [
      { key: "id", value: id },
      { key: "name", value: name },
      ...attributes,
    ],
    events,
  });
  if (label) {
    return el("div", {
      children: [
        el("label", {
          className: "form-label",
          innerText: label,
          attributes: [{ key: "for", value: id }],
        }),
        input,
      ],
    });
  }
  return input;
}
export function SearchInput({
  id,
  name,
  className = "",
  events = [],
  attributes = [],
}) {
  //<div class="input-group">
  //  <span class="input-group-text" id="basic-addon1">search</span>
  //  <input type="text" class="form-control" placeholder="Search"
  //  aria-describedby="basic-addon1">
  //</div>
  return el("div", {
    className: "input-group " + className,
    children: [
      el("span", {
        className: "input-group-text",
        innerText: "search",
        attributes: [{ key: "id", value: `${id}_label` }],
      }),
      Input({
        id,
        name,
        events,
        attributes: [
          { key: "placeholder", value: "Search" },
          { key: "aria-describedby", value: `${id}_label` },
          { key: "type", value: "search" },
          ...attributes,
        ],
      }),
    ],
  });
}

// <nav class="mt-3" >
//   <ul class="pagination">
//     <li class="page-item">
//       <a class="page-link" href="#">Previous</a>
//     </li>
//     <li class="page-item">
//       <a class="page-link" href="#">Next</a>
//     </li>
//   </ul>
// </nav>;
export function Pagination({
  className = "",
  hasNext = true,
  hasPrevious = false,
  onNext,
  onPrevious,
}) {
  return el("nav", {
    className,
    children: [
      el("ul", {
        className: "pagination",
        children: [
          el("li", {
            className: "page-item",
            children: [
              el("a", {
                innerText: "Next",
                className: "page-link " + (!hasNext && "disabled"),
                attributes: [{ key: "href", value: "#" }],
                events: [{ key: "click", value: hasNext ? onNext : undefined }],
              }),
            ],
          }),
          el("li", {
            className: "page-item",
            children: [
              el("a", {
                innerText: "Previous",
                className: "page-link " + (!hasPrevious && "disabled"),
                attributes: [{ key: "href", value: "#" }],
                events: [
                  { key: "click", value: hasPrevious ? onPrevious : undefined },
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
