export async function ghSearchRepositories({ query = "stars:>1", page = 1, perPage = 5 }) {
  const params = new URLSearchParams({
    q: query, page: String(page), per_page: String(perPage), sort: "stars"
  });
  const res = await fetch(`https://api.github.com/search/repositories?${params}`);
  if (!res.ok) throw new Error("Failed to fetch repositories");
  return res.json();
}

export async function ghGetRepo({ owner, repo }) {
  const res = await fetch(`https://api.github.com/repos/${owner}/${repo}`);
  if (!res.ok) throw new Error("Failed to fetch repository");
  return res.json();
}