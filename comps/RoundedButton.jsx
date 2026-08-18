const RoudedButton = ({ text, onClick, active = false }) => {
  return (
    <button
      className={`rounded-4xl bg-[#d1b39b] p-4 text-white ${active ? "bg-[#a08569]" : ""} `}
      onClick={onClick}
    >
      {text}
      {/* Button */}
    </button>
  );
};

export default RoudedButton;
