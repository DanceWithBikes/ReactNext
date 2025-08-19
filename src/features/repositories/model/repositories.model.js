import { createEffect, createEvent, createStore, sample, combine } from "effector";
import { ghSearchRepositories } from "@shared/api/github";
import {createGate} from "effector-react";

export const changeQuery = createEvent();
export const changePage = createEvent();
export const changePerPage = createEvent();
export const startRepositoriesSearch = createEvent(); // первая загрузка
export const fetchRepositoriesFx = createEffect(async (params) => ghSearchRepositories(params));

export const $query = createStore("react").on(changeQuery, (_, q) => q);
export const $page = createStore(1)
  .on(changePage, (_, val) => val)
  .on(changeQuery, () => 1);
export const $perPage = createStore(6).on(changePerPage, (_, v) => v);
export const $totalCount = createStore(0).on(fetchRepositoriesFx.doneData, (_, payload) => payload.total_count);
const $params = combine({ query: $query, page: $page, perPage: $perPage });

export const $repositories = createStore(null)
  .on(fetchRepositoriesFx.doneData, (_, data) => data);
export const $isRepositoriesLoading = fetchRepositoriesFx.pending;
export const $isRepositoriesError = createStore(false)
  .on(fetchRepositoriesFx, () => false)
  .on(fetchRepositoriesFx.fail, () => true);

export const RepositoriesGate = createGate();

sample({
  source: $params,
  clock: [RepositoriesGate.open, startRepositoriesSearch, changeQuery, changePage, changePerPage],
  target: fetchRepositoriesFx
});