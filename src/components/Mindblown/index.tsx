export const Mindblown = ({ handleClick }): JSX.Element => {
  return (
    <div className="absolute bottom-0 right-0 m-5">
      <button
        className="text-8xl py-2 px-4 text-black focus:outline-none appearance-none bg-transparent shadow-none border-none"
        onClick={handleClick}
      >
        🤯
      </button>
    </div>
  );
};
