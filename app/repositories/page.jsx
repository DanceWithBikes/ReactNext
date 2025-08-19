import HeaderTabs from "../_components/HeaderTabs";
import RepoList from "@features/repositories/ui/RepoList";
import {RepositoriesSearch} from "@features/repositories/RepositorySearch/ui";
import React from "react";
import RepositoryPagination from "@features/repositories/RepositoryPagination/ui";

export default function RepositoriesPage() {
  return (
    <>
      <HeaderTabs />
      <RepositoriesSearch />
      <RepoList />
      <RepositoryPagination />
    </>
  );
}