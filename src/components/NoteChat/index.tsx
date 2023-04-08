import React from "react";
import DesktopProgram from "../DesktopProgram";

interface NoteChatProps {
  className?: string
}

export const NoteChat: React.FC<NoteChatProps> = ({ className }) => { 
  return (
    <DesktopProgram title="NoteChat" icon="/notechat.svg" className={className}>
      <textarea className="textarea" rows={20} cols={100}/>
    </DesktopProgram>
  );
};
