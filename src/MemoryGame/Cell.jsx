export default function Cell({ value, show, index, handleFlippedCard }) {
  return (
    <div onClick={() => handleFlippedCard(index)} className="cell">
      {show ? value : "?"}
    </div>
  );
}
