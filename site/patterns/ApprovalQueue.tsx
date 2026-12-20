import { useState } from "react";
import { Disclosure, DisclosureTrigger, DisclosureContent, CodeBlock, TextDiff, Button } from "../../src";
const tasks = [
  ["重试次数", "retries", 2, 4],
  ["缓存时间", "ttl", 60, 120],
  ["并行上限", "workers", 4, 8],
] as const;
export default function ApprovalQueue() {
  const [queue, set] = useState<readonly (typeof tasks)[number][]>(tasks);
  const [passed, count] = useState(0);
  return (
    <div className="grid gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <strong role="status">
          {queue.length ? "待审 " + queue.length : "队列已清空"} · 已通过 {passed}
        </strong>
        {queue.length ? (
          <Button
            size="sm"
            variant="primary"
            onClick={() => {
              count(passed + queue.length);
              set([]);
            }}
          >
            全部通过
          </Button>
        ) : (
          <Button
            size="sm"
            onClick={() => {
              set(tasks);
              count(0);
            }}
          >
            重新演示
          </Button>
        )}
      </div>
      {queue.map(([label, key, before, after]) => (
        <Disclosure key={key} className="rounded-lg border border-line p-3">
          <DisclosureTrigger>
            {label} · {key}
          </DisclosureTrigger>
          <DisclosureContent>
            <div className="grid gap-3">
              <CodeBlock code={"config set " + key + " " + after} />
              <TextDiff mode="lines" before={key + " = " + before} after={key + " = " + after} />
              <div className="flex justify-end gap-2">
                {["拒绝", "通过"].map((action) => (
                  <Button
                    size="sm"
                    key={action}
                    onClick={() => {
                      if (action === "通过") count(passed + 1);
                      set(queue.filter((t) => t[1] !== key));
                    }}
                  >
                    {action}
                  </Button>
                ))}
              </div>
            </div>
          </DisclosureContent>
        </Disclosure>
      ))}
    </div>
  );
}
