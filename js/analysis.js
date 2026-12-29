/* 결과지 분석 페이지 */
document.addEventListener('DOMContentLoaded', () => {
  const A = C.analysis;
  document.getElementById('anaPlans').innerHTML = A.packages.map(p => `<article class="plan">
    <p class="plan-tag">${p.best ? '가장 많이 찾는 구성' : '결과지 분석'}</p><h3>${p.name}</h3>
    <p class="plan-price">${won(p.price)}</p>
    <p class="plan-title">${p.title}</p>
    <ul>${p.items.map(i => `<li>${i}</li>`).join('')}</ul>
    <a class="btn js-contact" href="#">신청하기</a></article>`).join('');
  document.getElementById('anaList').innerHTML = A.accepted.map(([n, d]) => `<div class="arow"><div><b>${n}</b><small>${d}</small></div></div>`).join('');
  wireLinks();
});
