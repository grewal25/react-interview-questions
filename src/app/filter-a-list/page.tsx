// Given a list of products, filter them as the user types in the search bar.
"use client";
import { useState } from "react";

export default function FilterList() {
  const listOfFruits = ["apple", "banana", "kiwi", "oranges"];
  const [userInput, setUserInput] = useState("");

  const onTypeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    // as user type in, we need compare it with our array values
    // when we found the value, we will show the flag that it has value

    const newVal = e.target.value;
    setUserInput(newVal);
  };
  // we have what user typed, now we need to compare it with list
  // as we type, we need to see if we have that word or letter in the list
  // say user typed ki, it should show kiwi
  const filteredWord = listOfFruits.filter((word) => word.includes(userInput));
  console.log("ttt", filteredWord);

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
      {userInput.length > 0 && filteredWord.map((x) => <p key={x}>{x}</p>)}
    </div>
  );
}
