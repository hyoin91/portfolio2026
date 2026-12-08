/* 프로젝트 정렬 — 데이터는 그대로 두고 «순서»만 새로 만든다 */

export const SORT_LABELS = {
  featured: "대표순",
  recent: "최근순",
};

/* 끝난 시점 = period의 마지막 "YYYY.MM" (월이 없으면 "YYYY").
   기간 글자로 정확히 안 나오는 프로젝트는 데이터에 sortDate를 직접 적는다 */
function getEndDate(project) {
  if (project.sortDate) return project.sortDate;
  const dates = project.period?.match(/\d{4}(\.\d{2})?/g) ?? [];
  return dates.at(-1) ?? "";
}

/* 늦게 끝난 것부터. "2023.11"과 "2023.07"은 글자 비교만으로 날짜 순서가 맞는다 */
function byRecent(a, b) {
  return getEndDate(b).localeCompare(getEndDate(a));
}

export function sortProjects(list, sort) {
  /* sort()는 원본 배열을 바꿔 버리므로 복사본([...list])을 정렬한다 */
  const recent = [...list].sort(byRecent);
  //if (sort === "recent") return recent;
  /* 제안 시안은 어떤 정렬이든 실제 프로젝트 뒤로 */
  const real =  recent.filter((project)=>!project.proposal);
  const proposals = recent.filter((project)=> project.proposal);
  if(sort === "recent") return [...real, ...proposals];

  /* 대표순 — featuredOrder 있는 것(작은 숫자부터) 먼저, 나머지는 최근순 그대로 뒤에 */
  const featured = real
    .filter((project) => project.featuredOrder != null)
    .sort((a, b) => a.featuredOrder - b.featuredOrder);
  const rest = real.filter((project) => project.featuredOrder == null);
  return [...featured, ...rest, ...proposals];
}
