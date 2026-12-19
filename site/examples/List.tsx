import {
  List,
  ListRow,
  ListRowMain,
  ListRowTitle,
  ListRowDescription,
  ListRowActions,
  Switch,
} from "../../src";
export default function Example() {
  return (
    <List>
      <ListRow>
        <ListRowMain>
          <ListRowTitle>通知</ListRowTitle>
          <ListRowDescription>接收活动摘要</ListRowDescription>
        </ListRowMain>
        <ListRowActions>
          <Switch aria-label="通知" />
        </ListRowActions>
      </ListRow>
    </List>
  );
}
