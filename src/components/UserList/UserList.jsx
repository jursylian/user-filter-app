import React from "react";
import { connect } from "react-redux";
import { UserItem } from "../UserItem/UserItem";
import styles from "../UserList/userList.module.css";

const UserListComponent = ({ users, filter }) => {
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(filter.toLowerCase())
  );

  return (
    <ul className={styles.userList}>
      {filteredUsers.length > 0 ? (
        filteredUsers.map((user) => <UserItem key={user.id} user={user} />)
      ) : (
        <li className={styles.noResults}>Пользователи не найдены</li>
      )}
    </ul>
  );
};

const mapStateToProps = (state) => ({
  users: state.users,
  filter: state.filter,
});

export const UserList = connect(mapStateToProps)(UserListComponent);
