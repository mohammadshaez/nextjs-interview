const RoudedButton = ({ text, onClick, active = false }) => {
  return (
    <button
      className={`rounded-4xl bg-[#d1b39b] cursor-pointer hover:bg-amber-700 p-4 text-white ${active ? "bg-amber-700" : ""} `}
      onClick={onClick}
    >
      {text}
      {/* Button */}
    </button>
  );
};

export default RoudedButton;
