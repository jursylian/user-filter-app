import React from "react";
import { connect } from "react-redux";
import { setFilter } from "../../redux/actions";
import styles from "../Filter/Filter.module.css";

const FilterComponent = ({ filter, setFilter }) => {
  return (
    <div className={styles.filterContainer}>
      <input
        type="text"
        value={filter}
        placeholder="Поиск пользователя..."
        onChange={(e) => setFilter(e.target.value)}
        className={styles.filterInput}
      />
    </div>
  );
};

const mapStateToProps = (state) => ({
  filter: state.filter,
});

export const Filter = connect(mapStateToProps, { setFilter })(FilterComponent);
