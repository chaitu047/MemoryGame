import { useEffect, useState } from "react";
import Cell from "./Cell";

export default function MemoryGame({ size }) {
  const arr = Array.from({ length: size }).map((_, i) => i + 1);
  const grid = () => [...arr, ...arr].sort(() => Math.random() - 0.5);
  const [matrix, setMatrix] = useState(grid());
  const [flippedCard, setFlippedCard] = useState([]);
  const [lock, setLock] = useState(false);
  useEffect(() => {
    if (flippedCard.length === 2) {
      setLock(true);
      setTimeout(() => {
        // if (matrix[flippedCard[0] === matrix[flippedCard[1]]]) {
        // }
        setFlippedCard([]);
        setLock(false);
      }, 3000);
    }
  }, [flippedCard]);

  const handleFlippedCard = (index) => {
    if (lock) return;
    setFlippedCard((prev) => {
      const set = new Set(prev);
      set.add(index);
      const copy = [...set];
      return copy;
    });
  };
  return (
    <div className="matrix">
      {matrix.map((val, index) => {
        let show = false;
        if (flippedCard.includes(index)) {
          show = true;
        }
        return (
          <Cell
            key={index}
            index={index}
            value={val}
            show={show}
            handleFlippedCard={handleFlippedCard}
          />
        );
      })}
    </div>
  );
}
