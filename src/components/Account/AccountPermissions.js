import React, { useState } from "react";
import axios from "axios";
import {
  Header,
  Checkbox,
  Table,
  Icon,
  Dropdown,
  Form,
  Button,
  Pagination,
} from "semantic-ui-react";
import cookie from "js-cookie";
import baseUrl from "../../utils/baseUrl";
import formatDate from "../../utils/formatDate";
import { set } from "nprogress";

function AccountPermissions() {
  const [users, setUsers] = useState([]);
  const [usersFiltered, setUsersFiltered] = useState([]);
  const [searchParams, setSearchParams] = useState("name");
  const [searchInput, setSearchInput] = useState("");
  const [perPage, setPerPage] = useState("25");
  const [page, setPage] = useState("1");

  React.useEffect(() => {
    getUsers();
  }, []);

  async function getUsers() {
    const url = `${baseUrl}/api/users`;
    const token = cookie.get("token");
    //    console.log(token);
    const payload = { headers: { Authorization: token } };
    const response = await axios.get(url, payload);
    setUsers(response.data);
    setUsersFiltered(response.data);
    //    console.log(response.data);
  }

  const handleSearchDropdown = (evt) => {
    const { value } = evt.target;
    setSearchParams(value);
    if (searchInput) {
      const newFilteredUsers = users.filter((user) =>
        user[value].toLowerCase().includes(searchInput.toLowerCase())
      );
      setUsersFiltered(newFilteredUsers);
      setPage(1);
    }
  };
  const handlePageDropdown = (evt) => {
    const { value } = evt.target;
    setPerPage(value);
  };
  const handleSearchInput = (evt) => {
    const { value } = evt.target;
    setSearchInput(value.toLowerCase());
    if (searchParams) {
      const newFilteredUsers = users.filter((user) =>
        user[searchParams].toLowerCase().includes(value.toLowerCase())
      );
      setUsersFiltered(newFilteredUsers);
      setPage(1);
    }
  };

  const filterUsers = (user) => {
    return user[searchParams].toLowerCase().includes(searchInput.toLowerCase());
  };

  const handlePaginationChange = (evt) => {
    setPage(evt.target.getAttribute("value"));
  };

  return (
    <div style={{ margin: "2em 0" }}>
      <Header className="user-permissions-header">
        <div className="user-permissions-header-top-container">
          <div className="user-permissions-header-top-box">
            <div className="user-permissions-header-left">
              <Icon name="settings" className="permission-header-icon" />
              <h2>User Permissions</h2>
            </div>
            <Pagination
              className="user-permissions-pagination"
              defaultActivePage={1}
              totalPages={Math.ceil(usersFiltered.length / perPage)}
              onPageChange={handlePaginationChange}
            />
            <div className="per-page-box">
              <label className="per-page-label">#/page</label>
              <select
                className="user-permissions-page-dropdown"
                onChange={handlePageDropdown}
                value={perPage}
                name="search"
              >
                <option value="25">25</option>
                <option value="50">50</option>
                <option value="100">100</option>
                <option value="999999">all</option>
              </select>
            </div>
          </div>
        </div>
        <div className="user-permissions-bottom-container">
          <div className="user-permissions-header-middle">
            <select
              className="user-permissions-search-dropdown"
              onChange={handleSearchDropdown}
              value={searchParams}
              name="search"
            >
              <option value="name">Name</option>
              <option value="email">Email</option>
              {/* <option value='username'>Username</option> */}
            </select>
            <input
              className="user-permissions-search-input"
              type="text"
              name="searchInput"
              value={searchInput}
              onChange={handleSearchInput}
              placeholder="Type here to Search"
            />
          </div>
          <div className="user-permissions-notification">
            {usersFiltered.length < 1 ? <p>No accounts found.</p> : <p></p>}
          </div>
        </div>
      </Header>
      <Table compact celled>
        <Table.Header>
          <Table.Row>
            <Table.HeaderCell>#</Table.HeaderCell>
            <Table.HeaderCell>Privileges</Table.HeaderCell>
            <Table.HeaderCell>Name</Table.HeaderCell>
            <Table.HeaderCell>Email</Table.HeaderCell>
            <Table.HeaderCell>Username</Table.HeaderCell>
            <Table.HeaderCell>Joined</Table.HeaderCell>
            <Table.HeaderCell>Updated</Table.HeaderCell>
            {/* <Deck.HeaderCell>Delete</Deck.HeaderCell> */}
          </Table.Row>
        </Table.Header>

        <Table.Body>
          {usersFiltered.map((user, index) => {
            if (index < page * perPage && index >= (page - 1) * perPage) {
              return (
                <UserPermission key={user._id} user={user} index={index} />
              );
            }
          })}
        </Table.Body>
      </Table>
    </div>
  );
}

function UserPermission({ user, index }) {
  const [premium, setPremium] = React.useState(user.roles.includes("premium"));
  async function handleChangePermission(event, data) {
    const url = `${baseUrl}/api/account`;
    const payload = {
      _id: user._id,
      roles: data.value,
      action: "update",
    };
    console.log(data.value);
    await axios.put(url, payload);
  }

  const roleOptions = [
    {
      text: "Pro",
      value: "pro",
      key: "pro",
    },

    {
      text: "Standard",
      value: "standard",
      key: "standard",
    },
  ];

  return (
    <Table.Row>
      <Table.Cell>{index + 1}</Table.Cell>
      <Table.Cell collapsing>
        <Dropdown
          options={roleOptions}
          id="rolePicker"
          defaultValue={user.roles}
          multiple={true}
          selection
          onChange={handleChangePermission}
        />
      </Table.Cell>
      <Table.Cell>{user.name}</Table.Cell>
      <Table.Cell>{user.email}</Table.Cell>
      <Table.Cell>{user.username}</Table.Cell>
      <Table.Cell>{formatDate(user.createdAt)}</Table.Cell>
      <Table.Cell>{formatDate(user.updatedAt)}</Table.Cell>
      {/* <Deck.Cell>
        <Form.Field
          control={Button}
          color='red'
          icon='trash alternate'
          content=''
          onClick={(e) => handleUserDelete(p)}
        />
      </Deck.Cell> */}
    </Table.Row>
  );
}

export default AccountPermissions;
