import { Header, Icon, Segment, Label } from "semantic-ui-react";
import formatDate from "../../utils/formatDate";

function AccountHeader({ roles, email, name, createdAt }) {
  return (
    <Segment>
      <Label
        color="blue"
        size="large"
        ribbon
        icon="privacy"
        style={{ textTransform: "capitalize" }}
        content={roles}
      />
      <Header textAlign="center" as="h1" icon>
        <Icon name="user" color="grey" />
        {name}
        <Header.Subheader>{email}</Header.Subheader>
        
      </Header>
    </Segment>
  );
}

export default AccountHeader;
