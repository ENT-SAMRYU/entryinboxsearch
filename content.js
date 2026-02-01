(function () {
  let searchInput = null;

  // 한글 초성 추출 함수
  function getChosung(str) {
    const cho = [
      'ㄱ', 'ㄲ', 'ㄴ', 'ㄷ', 'ㄸ', 'ㄹ', 'ㅁ', 'ㅂ', 'ㅃ', 'ㅅ',
      'ㅆ', 'ㅇ', 'ㅈ', 'ㅉ', 'ㅊ', 'ㅋ', 'ㅌ', 'ㅍ', 'ㅎ'
    ];
    let result = "";
    for (let i = 0; i < str.length; i++) {
      const code = str.charCodeAt(i) - 44032;
      if (code > -1 && code < 11172) {
        result += cho[Math.floor(code / 588)];
      } else {
        result += str.charAt(i);
      }
    }
    return result;
  }

  function initSearch() {
    const backpackView = document.querySelector('.entryPlaygroundBackPackView');
    if (!backpackView) return;

    if (document.querySelector('.entry-backpack-search-wrapper')) return;

    const titleArea = backpackView.querySelector('[class*="titleArea__"]');
    if (!titleArea) return;

    // 검색창 생성
    const wrapper = document.createElement('div');
    wrapper.className = 'entry-backpack-search-wrapper';
    
    const input = document.createElement('input');
    input.type = 'text';
    input.placeholder = '보관함 검색';
    input.className = 'entry-backpack-search-input';
    
    input.addEventListener('input', (e) => {
      filterItems(e.target.value);
    });

    input.addEventListener('mousedown', (e) => e.stopPropagation());
    input.addEventListener('click', (e) => e.stopPropagation());

    wrapper.appendChild(input);
    titleArea.appendChild(wrapper);
    searchInput = input;
  }

  function filterItems(query) {
    const backpackView = document.querySelector('.entryPlaygroundBackPackView');
    if (!backpackView) return;

    const items = backpackView.querySelectorAll('[class*="item__"]');
    const lowerQuery = query.toLowerCase().trim();
    const isChosungQuery = /^[ㄱ-ㅎ]+$/.test(lowerQuery);
    
    if (lowerQuery.length > 0) {
      backpackView.classList.add('searching-active');
    } else {
      backpackView.classList.remove('searching-active');
    }

    items.forEach((item) => {
      const nameInput = item.querySelector('[class*="input__"]');
      
      // 검색 중이 아닐 때는 모든 아이템 표시 (기본 상태 유지)
      if (lowerQuery.length === 0) {
        item.style.display = '';
        return;
      }

      // 검색 중일 때: 이름이 없는 빈 아이템(회색 칸)은 무조건 숨김
      if (!nameInput) {
        item.style.display = 'none';
        return;
      }

      const name = nameInput.value.toLowerCase();
      let isMatch = false;

      if (isChosungQuery) {
        // 초성 검색
        const nameChosung = getChosung(name);
        isMatch = nameChosung.includes(lowerQuery);
      } else {
        // 일반 검색
        isMatch = name.includes(lowerQuery);
      }

      if (isMatch) {
        item.style.display = '';
      } else {
        item.style.display = 'none';
      }
    });
  }

  const observer = new MutationObserver((mutations) => {
    const backpackView = document.querySelector('.entryPlaygroundBackPackView');
    if (backpackView && !backpackView.classList.contains('entryRemove')) {
      initSearch();
      if (searchInput && searchInput.value) {
        filterItems(searchInput.value);
      }
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });

  initSearch();
})();
