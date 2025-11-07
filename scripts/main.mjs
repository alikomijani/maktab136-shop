import { getProducts } from "./api.mjs";
import { createProductCard, el, Pagination, SearchInput } from "./dom.mjs";

let searchQ = "";
let limit = 8;
let page = 1;
let hasNext = true;
let hasPrevious = false;

async function setHasNext(has) {
  if (has !== hasNext) {
    hasNext = has;
    initialPage();
  }
}
async function setHasPrevious(has) {
  if (has !== hasPrevious) {
    hasPrevious = has;
    initialPage();
  }
}
async function setPage(pageNumber) {
  if (page !== pageNumber) {
    page = pageNumber;
    initialPage();
  }
}
async function setSearchQ(string) {
  if (searchQ !== string) {
    searchQ = string;
    initialPage();
  }
}

async function createProductSection({ q = "", page = 1 }) {
  const res = await getProducts({ q, page });
  if (res.total > page * limit) {
    setHasNext(true);
  } else {
    setHasNext(false);
  }
  if (page === 1) {
    setHasPrevious(false);
  } else {
    setHasPrevious(true);
  }
  const row1 = el("div", {
    className: "row",
    children: res.list.slice(0, 4).map((item) =>
      el("div", {
        className: "col-3",
        children: [createProductCard(item)],
      })
    ),
  });
  const row2 = el("div", {
    className: "row mt-3",
    children: res.list.slice(4).map((item) =>
      el("div", {
        className: "col-3",
        children: [createProductCard(item)],
      })
    ),
  });
  return el("div", {
    className: "container",
    children: [row1, row2],
  });
}

async function initialPage() {
  const main = document.querySelector("main");
  const productSection = await createProductSection({ q: searchQ, page: page });
  const searchInput = SearchInput({
    id: "search",
    name: "search",
    className: "my-3",
    attributes: [{ key: "value", value: searchQ }],
    events: [
      {
        key: "input",
        value: function (e) {
          setSearchQ(e.target.value);
          setPage(1);
        },
      },
    ],
  });
  const paginate = Pagination({
    className: "mt-3",
    hasNext: hasNext,
    hasPrevious: hasPrevious,
    onNext: function (e) {
      e.preventDefault();
      setPage(page + 1);
    },
    onPrevious: function (e) {
      e.preventDefault();
      setPage(page - 1);
    },
  });
  if (main) {
    main.innerHTML = "";
    main.append(
      searchInput,
      productSection,
      paginate
      // el("button", {
      //   innerText: "reset",
      //   events: [
      //     {
      //       key: "click",
      //       value: function (e) {
      //         setSearchQ("");
      //       },
      //     },
      //   ],
      // })
    );
    const input = searchInput.querySelector("input");
    input?.focus();
    const length = input?.value.length || 0;
    input?.setSelectionRange(length, length);
  } else {
    throw new Error("can not find main element");
  }
}

initialPage();
