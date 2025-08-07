import { useEffect, useState } from "react";

export default function TicTacToe() {
  // a way to render 3 x 3 grid
  // keep them empty
  // all the odd number clicks should turn into X
  // all the even number clicks should turn into O
  // these values should be input values so user can type O or X
  // user can only put 0 or X into those grid
  // total 9 values
  // how to win this game?
  // compare winninig combinations and compare it with user1 and user2
  // say wining comb is [[0,0], [0,1], [0,2]]
  // we will have two states adding each input to an array for each user
  // the user which matches with wining comp first, will win

  const [initialValues, setInitialValue] = useState({
    "00": "-",
    "01": "-",
    "02": "-",
    "10": "-",
    "11": "-",
    "12": "-",
    "20": "-",
    "21": "-",
    "22": "-",
  });

  //     ["00", "01", "02"],
  //     ["10", "11", "12"],
  //     ["20", "21", "22"],
  //   ];
  const [winner, setWinner] = useState(false);
  const [turnCount, setTurnCount] = useState(0);

  const [playATries, setPlayATries] = useState([]);
  const [plaBTries, setPlayBTries] = useState([]);
  const playBTries = [];
  const handleClick = (cell) => {
    // playATries.push(col);
    // setPlayATries((prevState) => [...prevState, col]);
    const currentPlayer = turnCount % 2 === 0 ? "X" : "O";
    const updatedGrid = {
      ...initialValues,
      [cell]: currentPlayer,
    };
    setInitialValue(updatedGrid);
    // setWhatClicked(cell);
    // setInitialValue();

    setTurnCount(turnCount + 1);

    console.log("playATries array", playATries);
  };

  const winingCombo = [
    // Rows
    ["00", "01", "02"],
    ["10", "11", "12"],
    ["20", "21", "22"],

    // Columns
    ["00", "10", "20"],
    ["01", "11", "21"],
    ["02", "12", "22"],

    // Diagonals
    ["00", "11", "22"],
    ["02", "11", "20"],
  ];

  const didPlayerWin = winingCombo.some((combo) =>
    combo.every((cell) => playATries.includes(cell))
  );

  useEffect(() => {
    console.log("qqqq", playATries);
    if (didPlayerWin) {
      setWinner(true);
    }
    // console.log("rrr", didPlayerWin();
  }, [winner, winingCombo]);

  return (
    <div>
      {[0, 1, 2].map((row) => (
        <div key={row} className="flex">
          {[0, 1, 2].map((col) => {
            const key = `${row}${col}`;
            return (
              <button
                key={key}
                className="w-12 h-12 border m-1 text-xl"
                onClick={() => handleClick(key)}
              >
                {initialValues[key]}
              </button>
            );
          })}
        </div>
      ))}
    </div>

    //
    //   {winner && "A won"}
    // </div>
  );
}
