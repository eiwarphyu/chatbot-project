import userProfile from '../assets/user.png';
import robotProfile from '../assets/robot.png';
import type { Props } from '../App';
import './ChatMessage.css'; 

export function ChatMessage({sender, message, time}: Props) {
  return (
    <div className={
      sender === 'user' ? 'chat-message-user': 'chat-message-robot'
    }>
      {sender === 'robot' && <img src={robotProfile} width='45'/>}
      <div className='message'>
        {message}
        <div className='time'>{time}</div>
      </div>
      {sender === 'user' && <img src={userProfile} width='45'/>}
    </div>
  )
}