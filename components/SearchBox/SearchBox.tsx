"use client";

import type { ChangeEvent } from "react";
import styles from "./SearchBox.module.css";

interface SearchBoxProps {
  onSearch: (value: string) => void;
}

function SearchBox({ onSearch }: SearchBoxProps) {
  const handleInput = (event: ChangeEvent<HTMLInputElement>): void => {
    onSearch(event.currentTarget.value);
  };

  return (
    <input
      className={styles.input}
      type="text"
      placeholder="Search notes"
      onChange={handleInput}
    />
  );
}

export default SearchBox;
