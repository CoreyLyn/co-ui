import { Accordion, AccordionItem, AccordionTrigger, AccordionContent, Link } from "../../src";
export default function Example() {
  return (
    <Accordion type="single" collapsible>
      {["安装", "使用"].map((v) => (
        <AccordionItem value={v} key={v}>
          <AccordionTrigger>{v}</AccordionTrigger>
          <AccordionContent>
            <Link href="#/getting-started">{v}指南</Link>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
