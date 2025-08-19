"use client";

import React from 'react';
import { Pagination } from "@widgets/pagination/ui";
import { $page, $totalCount, changePage } from "@features/repositories/model/repositories.model";
import { useUnit } from "effector-react";

const RepositoryPagination = () => {
  const [page, totalCount] = useUnit([
    $page,
    $totalCount
  ]);

  const setPage = (val) => changePage(val);

  return (
      <Pagination page={page} totalCount={totalCount} setPage={setPage}/>
  );
};

export default RepositoryPagination;