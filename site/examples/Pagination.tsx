import { Pagination, PaginationContent, PaginationItem, PaginationButton } from "../../src";
import { useState } from "react";
export default function Example() {
  const [page, set] = useState(1);
  return (
    <Pagination aria-label="列表分页">
      <PaginationContent>
        {[1, 2, 3].map((n) => (
          <PaginationItem key={n}>
            <PaginationButton active={page === n} onClick={() => set(n)}>
              {n}
            </PaginationButton>
          </PaginationItem>
        ))}
      </PaginationContent>
    </Pagination>
  );
}
