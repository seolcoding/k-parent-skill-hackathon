import {
  CATEGORY_LABELS,
  CATEGORY_ORDER,
  createDetailViewModel,
  loadAppData,
} from "./detail-data.mjs";

const params = new URLSearchParams(window.location.search);
const state = {
  data: null,
  festivalId: params.get("id"),
  tab: params.get("tab"),
};

const elements = {
  sourceBadge: document.querySelector("#source-badge"),
  hero: document.querySelector("#festival-hero"),
  summary: document.querySelector("#festival-summary"),
  tabs: document.querySelector("#related-tabs"),
  relatedList: document.querySelector("#related-list"),
};

function textOrDash(value) {
  return value || "정보 확인 필요";
}

function fallbackImage(title) {
  return `https://source.unsplash.com/1200x800/?${encodeURIComponent(`${title} 부산`)}`;
}

function renderNotFound(sourceLabel) {
  elements.sourceBadge.textContent = sourceLabel;
  elements.hero.innerHTML = `
    <div class="not-found">
      <p class="eyebrow">여행지를 찾을 수 없습니다</p>
      <h1>다시 목록에서 여행지를 선택해주세요.</h1>
      <a class="primary-link" href="../02-home-page/index.html">대표페이지로 돌아가기</a>
    </div>
  `;
  elements.summary.innerHTML = "";
  elements.tabs.innerHTML = "";
  elements.relatedList.innerHTML = "";
}

function renderHero(viewModel) {
  const festival = viewModel.festival;
  elements.sourceBadge.textContent = viewModel.sourceLabel;
  elements.hero.innerHTML = `
    <div class="hero-image">
      <img src="${festival.imageUrl ?? festival.thumbnailUrl ?? fallbackImage(festival.title)}" alt="${festival.title}">
    </div>
    <div class="hero-copy">
      <p class="eyebrow">${textOrDash(festival.district)}</p>
      <h1>${festival.title}</h1>
      <p>${festival.subtitle ?? festival.description}</p>
    </div>
  `;
}

function renderSummary(festival) {
  const rows = [
    ["장소", festival.place ?? festival.mainPlace],
    ["주소", festival.address],
    ["운영", festival.usageDay],
    ["시간", festival.usageTime],
    ["요금", festival.usageAmount],
    ["교통", festival.trafficInfo],
    ["연락처", festival.contactTel],
    ["편의", festival.accessibility],
  ];

  elements.summary.innerHTML = `
    <article class="description">
      <p class="eyebrow">핵심 설명</p>
      <p>${festival.compactDescription ?? festival.description}</p>
    </article>
    <dl class="summary-grid">
      ${rows
        .map(
          ([label, value]) => `
            <div>
              <dt>${label}</dt>
              <dd>${textOrDash(value)}</dd>
            </div>
          `,
        )
        .join("")}
    </dl>
  `;
}

function updateTabQuery(tab) {
  const nextParams = new URLSearchParams(window.location.search);
  nextParams.set("tab", tab);
  history.replaceState(null, "", `${window.location.pathname}?${nextParams.toString()}`);
}

function renderTabs(viewModel) {
  elements.tabs.innerHTML = "";
  for (const category of CATEGORY_ORDER) {
    const button = document.createElement("button");
    button.type = "button";
    button.role = "tab";
    button.className = category === viewModel.activeTab ? "active" : "";
    button.textContent = CATEGORY_LABELS[category];
    button.addEventListener("click", () => {
      state.tab = category;
      updateTabQuery(category);
      render();
    });
    elements.tabs.append(button);
  }
}

function renderRelated(items) {
  if (items.length === 0) {
    elements.relatedList.innerHTML = `<p class="empty-state">이 탭의 추천 정보가 아직 없습니다.</p>`;
    return;
  }

  elements.relatedList.innerHTML = items
    .map(
      (item) => `
        <article class="related-card">
          <p class="eyebrow">${item.areaLabel}</p>
          <h3>${item.title}</h3>
          <p>${item.description}</p>
          <div class="related-meta">
            <span>${item.priceLabel ?? "가격 확인 필요"}</span>
            <span>${item.tags.map((tag) => `#${tag}`).join(" ")}</span>
          </div>
        </article>
      `,
    )
    .join("");
}

function render() {
  const viewModel = createDetailViewModel(state.data, {
    festivalId: state.festivalId,
    tab: state.tab,
  });

  if (viewModel.status === "not-found") {
    renderNotFound(viewModel.sourceLabel);
    return;
  }

  state.tab = viewModel.activeTab;
  renderHero(viewModel);
  renderSummary(viewModel.festival);
  renderTabs(viewModel);
  renderRelated(viewModel.relatedItems);
}

try {
  state.data = await loadAppData();
  render();
} catch (error) {
  renderNotFound("데이터 없음");
  elements.hero.insertAdjacentHTML("beforeend", `<p class="error">${error.message}</p>`);
}
