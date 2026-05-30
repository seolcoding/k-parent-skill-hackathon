import { createHomeViewModel, loadAppData } from "./home-data.mjs";

const state = {
  data: null,
  query: "",
  selectedCard: null,
};

const elements = {
  search: document.querySelector("#search-input"),
  sourceBadge: document.querySelector("#source-badge"),
  resultCount: document.querySelector("#result-count"),
  festivalList: document.querySelector("#festival-list"),
  emptyState: document.querySelector("#empty-state"),
  preview: document.querySelector("#festival-preview"),
};

function fallbackImage(title) {
  const encoded = encodeURIComponent(`${title} 부산 가족여행`);
  return `https://source.unsplash.com/900x700/?${encoded}`;
}

function renderCards(viewModel) {
  elements.festivalList.innerHTML = "";
  elements.emptyState.hidden = viewModel.cards.length > 0;

  for (const card of viewModel.cards) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "festival-card";
    button.dataset.cardId = card.id;
    button.innerHTML = `
      <span class="card-image-wrap">
        <img src="${card.imageUrl ?? fallbackImage(card.title)}" alt="${card.title}" loading="lazy">
        <span class="card-chip">${card.metaLabel}</span>
      </span>
      <span class="card-body">
        <span class="card-title-row">
          <strong>${card.title}</strong>
          <span>${card.sourceLabel}</span>
        </span>
        <span class="card-location">${card.locationLabel}</span>
        <span class="card-summary">${card.summary}</span>
      </span>
    `;
    button.addEventListener("click", () => {
      state.selectedCard = card;
      renderPreview(card);
    });
    elements.festivalList.append(button);
  }
}

function renderPreview(card) {
  if (!card) {
    elements.preview.innerHTML = `
      <p class="preview-kicker">여행지 미리보기</p>
      <h2>카드를 선택하면 주요 정보가 여기에 표시됩니다.</h2>
      <p>검색으로 후보를 좁히고, 가족에게 맞는 축제를 눌러 상세 정보를 확인하세요.</p>
    `;
    return;
  }

  elements.preview.innerHTML = `
    <p class="preview-kicker">${card.locationLabel}</p>
    <h2>${card.title}</h2>
    <p>${card.summary}</p>
    <div class="preview-actions">
      <a class="primary-link" href="${card.detailHref}">상세 페이지 보기</a>
    </div>
  `;
}

function render() {
  if (!state.data) {
    return;
  }

  const viewModel = createHomeViewModel(state.data, state.query);
  elements.sourceBadge.textContent = viewModel.sourceLabel;
  elements.resultCount.textContent = `${viewModel.resultCount}개 여행지`;
  renderCards(viewModel);

  const selectedStillVisible = viewModel.cards.find(
    (card) => card.id === state.selectedCard?.id,
  );
  state.selectedCard = selectedStillVisible ?? viewModel.cards[0] ?? null;
  renderPreview(state.selectedCard);
}

elements.search.addEventListener("input", (event) => {
  state.query = event.target.value;
  render();
});

try {
  state.data = await loadAppData();
  render();
} catch (error) {
  elements.festivalList.innerHTML = "";
  elements.emptyState.hidden = false;
  elements.emptyState.textContent = "여행 데이터를 불러오지 못했습니다.";
  elements.preview.innerHTML = `<p>${error.message}</p>`;
}

