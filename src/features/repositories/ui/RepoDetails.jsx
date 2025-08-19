"use client";

import { useEffect } from "react";
import { useUnit } from "effector-react";
import {
  fetchRepoByNameFx, $selectedRepository, $isRepoLoading, $isRepositoryError
} from "@features/repositories/model/repoDetails.model";

export default function RepoDetails({ owner, repo }) {
  const [data, loading, isError] = useUnit([$selectedRepository, $isRepoLoading, $isRepositoryError]);

  useEffect(() => {
    if (owner && repo) fetchRepoByNameFx({ owner, repo });
  }, [owner, repo]);

  if (loading) return <div style={{ padding: 16 }}>Loading…</div>;
  if (isError) return <div style={{ padding: 16 }}>Failed to load</div>;
  if (!data) return <div style={{ padding: 16 }}>No data</div>;

  return (
    <div style={{ padding: 16 }}>
      <h2>{data.full_name}</h2>
      <p>{data.description}</p>
      <p>⭐ {data.stargazers_count}</p>
      <a href={data.html_url} target="_blank">Open on GitHub</a>
    </div>
  );
}