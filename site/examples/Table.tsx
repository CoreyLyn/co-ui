import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "../../src";
export default function Example() {
  return (
    <Table>
      <TableHeader>
        <TableRow>
          <TableHead scope="col">名称</TableHead>
          <TableHead scope="col">数量</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>收藏</TableCell>
          <TableCell>12</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}
