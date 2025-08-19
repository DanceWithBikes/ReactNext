import HeaderTabs from "../../../_components/HeaderTabs";
import RepoDetails from "@features/repositories/ui/RepoDetails";

export default async function RepositoryDetailsPage({ params }) {
  const { owner, repo } = await params || {};
  return (
    <>
      <HeaderTabs />
      <RepoDetails owner={owner} repo={repo} />
    </>
  );
}