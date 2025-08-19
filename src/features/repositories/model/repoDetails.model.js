import { createEffect, createStore } from "effector";
import { ghGetRepo } from "@shared/api/github";

export const fetchRepoByNameFx = createEffect(async (p) => ghGetRepo(p));

export const $selectedRepository = createStore(null)
  .on(fetchRepoByNameFx.doneData, (_, data) => data);

export const $isRepoLoading = fetchRepoByNameFx.pending;
export const $isRepositoryError = createStore(false)
  .on(fetchRepoByNameFx, () => false)
  .on(fetchRepoByNameFx.fail, () => true);