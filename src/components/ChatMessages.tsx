import { useRef, useEffect } from 'react';
import { ChatMessage } from "./ChatMessage";
import type { Props } from '../App';
import './ChatMessages.css';

interface messagesProps {
  chatMessages: Props[];
}
export function ChatMessages({chatMessages}: messagesProps) {
  const ref =useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = ref.current;
    if (!container) return;
    container.scrollTop = container.scrollHeight;
    
  }, [chatMessages]);

  return(
    <div className="chat-container" ref={ref}>
      {chatMessages.length === 0 && (
        <p className="welcome-message">
        Welcom to the chatbot project! Send a message using the textbox below.
        </p>)}
        
      {chatMessages.map((chatMessage) => {
        return <ChatMessage key={chatMessage.id} id={chatMessage.id} sender={chatMessage.sender} message={chatMessage.message} time={chatMessage.time}/>
      })}
    </div>
  );
}