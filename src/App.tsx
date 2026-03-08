import { useState } from 'react'
import './App.css'
import { ChatMessages } from './components/ChatMessages';
import { ChatInput } from './components/ChatInput';

export interface Props {
  sender: string;
  message: React.ReactNode;
  id: string;
  time: string;
}
function App() {
  const [chatMessages, setChatMessages] = useState<Props[]>([]);
  const [inputAtBottom, setInputAtBottom] = useState(false);

  const toggleInputPosition = () => {
    setInputAtBottom(!inputAtBottom);
  };

  return (
    <div className={`app-container ${inputAtBottom ? 'app-container-bottom' : 'app-container-top'}`}>
      {!inputAtBottom && <ChatInput setChatMessages={setChatMessages} chatMessages={chatMessages}/>}
      <ChatMessages chatMessages={chatMessages}/>
      {inputAtBottom && <ChatInput setChatMessages={setChatMessages} chatMessages={chatMessages}/>}
      <div className="position-switcher-container">
        <a className="position-switcher" onClick={toggleInputPosition}>
          {inputAtBottom ? 'Move textbox to top' : 'Move textbox to bottom'}
        </a>
      </div>
    </div>
  )
}

export default App
