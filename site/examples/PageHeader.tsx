import { PageHeader, Link, PageTitle } from "../../src";
export default function Example() {
  return (
    <PageHeader>
      <Link href="#/">概览</Link>
      <PageTitle asChild>
        <h2>工作空间</h2>
      </PageTitle>
    </PageHeader>
  );
}
