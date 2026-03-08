import { useState } from "react";
import type { Props } from '../App';
import { Chatbot } from 'supersimpledev';
import Loading from '../assets/loading-spinner.gif';
import './ChatInput.css';

interface ChatInputProps {
  chatMessages: Props[];
  setChatMessages: React.Dispatch<React.SetStateAction<Props[]>>
}

export function ChatInput({chatMessages, setChatMessages}: ChatInputProps) {
  const [ isLoading, setIsLoading ] = useState(false);
  const [inputValue, setInputValue] = useState('');
  
  const handleSend = async () =>{
    if (inputValue.trim() === '' || isLoading) return;

    const newChatMessages = [
      ...chatMessages,
      { sender: 'user', 
        message: inputValue,
        id: crypto.randomUUID(),
        time: new Date().toLocaleTimeString('en-US',{
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        })
      }
    ]
    setChatMessages(newChatMessages);
    setInputValue('');

    setIsLoading(true);

    setChatMessages ([
      ...newChatMessages,
      { sender: 'robot', 
        message: <img src={Loading} width='40' height="40"/>,
        id: crypto.randomUUID(),
        time: new Date().toLocaleTimeString('en-US',{
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        })
      }

    ])

    const response = await Chatbot.getResponseAsync(inputValue);

    setIsLoading(false);

    setChatMessages([
      ...newChatMessages,
      { sender: 'robot', 
        message: response,
        id: crypto.randomUUID(),
        time: new Date().toLocaleTimeString('en-US',{
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        })
      }
    ])
  }

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSend();
    }
  }

  return (
    <div className="chat-input-container">
      <input type='text' 
      className="chat-input"
      onChange={(event) =>{
        setInputValue(event.target.value);
      }}
      onKeyDown={handleKeyDown}
      value={inputValue}
      placeholder='Type your message here...'/>
      <button 
      className="send-button"
      onClick={handleSend}
      
      >Send</button>
    </div>
  )
}