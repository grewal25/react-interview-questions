// Let the user type a word and check if it exists in a hardcoded array.
"use client";
import { useState } from "react";

export default function Search() {
  const listOfFruits = ["apple", "banana", "kiwi", "oranges"];
  const [userInput, setUserInput] = useState("");
  const [found, setFound] = useState(false);

  const onTypeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // as user type in, we need compare it with our array values
    // when we found the value, we will show the flag that it has value
    const newVal = e.target.value;
    setUserInput(newVal);

    if (listOfFruits.includes(newVal)) {
      setFound(true);
    }
  };

  return (
    <div className="m-4">
      <p>Find your fav fruite</p>
      <input
        type="text"
        name="search friuit"
        value={userInput}
        id=""
        required
        autoFocus
        onChange={onTypeChange}
        className="outline-1 "
      />
      {found && "we found it"}
    </div>
  );
}
