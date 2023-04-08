import { FC, PropsWithChildren } from "react";
import { Mindblown } from "../Mindblown";
import { NoteChat } from "../NoteChat";

interface Props extends PropsWithChildren {
  handleClick: () => void;
}

export const Desktop: FC<Props> = ({ children, handleClick }) => {
  return (
    <main className="grid grid-cols-4 grid-rows-4 w-screen h-screen">
      {children}
      <NoteChat />
      <Mindblown handleClick={handleClick} />
    </main>
  );
};
