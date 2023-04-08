import { useState, type ReactNode } from "react";
import Image from "next/image";
import "98.css";

interface DesktopProgramProps {
  children: ReactNode
  icon: string
  title: string
}

const DesktopProgram: React.FC<DesktopProgramProps> = ({ children, title, icon }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleOpen = () => {
    setIsOpen(true);
  };

  return (
    <>
      <button
  onClick={handleOpen}
  className="appearance-none bg-transparent border-2 border-gray-300 shadow-inner focus:outline-none text-gray-100 w-1/2 font-bold col-span-1 row-span-1 flex flex-col items-center justify-center p-2 hover:none active:none active:outline-none hover:outline-none"
>
        <Image className="p-0 m-1" src={icon} alt={title} width={256} height={256} />
        {title}
      </button>

      {isOpen && (
        <div className="fixed inset-0 flex items-center justify-center z-10">
          <div className="window">
            <div className="title-bar">
              <div className="title-bar-text">{title}</div>
              <div className="title-bar-controls">
                <button aria-label="Minimize" />
                <button aria-label="Maximize" />
                <button aria-label="Close" onClick={handleClose} />
              </div>
            </div>
            <div className="window-body overflow-auto">{children}</div>
          </div>
        </div>
      )}
    </>
  );
};

export default DesktopProgram;
