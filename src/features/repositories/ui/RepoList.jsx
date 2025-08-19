"use client";

import { useUnit } from "effector-react";
import {
  $repositories,
  $isRepositoriesLoading,
  $query,
  $page,
  $isRepositoriesError, RepositoriesGate
} from "@features/repositories/model/repositories.model";
import SafeList from "@shared/helpers/SafeList";
import RepoCard from "@features/repositories/RepositoryCard/ui";
import {Box} from "@mui/material";
import React from "react";

export default function RepoList() {
  const [repos, loading, query, page, error] = useUnit([$repositories, $isRepositoriesLoading, $query, $page, $isRepositoriesError]);

  return (
    <div style={{ padding: 16 }}>
      <RepositoriesGate />

      {loading && <div style={{ marginTop: 12 }}>Loading...</div>}
        <Box sx={{ display: 'flex', flexWrap: "wrap", justifyContent: "center" }}>
          <SafeList
            data={repos?.items}
            isLoading={loading}
            error={error}
            wrapper={ <Box sx={{ flexWrap: "wrap" }}/>}
            renderItem={(repo) => <RepoCard repo={repo}/>}
            keyExtractor={(repo) => repo.id}
          />
        </Box>
    </div>
  );
}