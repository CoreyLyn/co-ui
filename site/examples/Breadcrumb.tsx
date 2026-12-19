import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbSeparator, BreadcrumbPage } from "../../src";
export default function Example() {
  return (
    <Breadcrumb aria-label="示例路径">
      <BreadcrumbItem>
        <BreadcrumbLink href="#/">概览</BreadcrumbLink>
      </BreadcrumbItem>
      <BreadcrumbSeparator />
      <BreadcrumbItem>
        <BreadcrumbPage>详情</BreadcrumbPage>
      </BreadcrumbItem>
    </Breadcrumb>
  );
}
