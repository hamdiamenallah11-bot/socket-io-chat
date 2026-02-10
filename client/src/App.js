import './App.css';
import io from 'socket.io-client';
import { useEffect, useState } from 'react';

const socket = io("http://localhost:3001");
function App() {
  //Room state
  const [room, setRoom] = useState(""); 
  
  //Message states
  const [message, setMessage] = useState("");
  const [messageReceived, setMessageReceived] = useState("");
  
  const sendMessage = () => {
    socket.emit("send_message", { message: message, room: room });
  };
  const joinRoom = () => {
    if (room !== "") {
      socket.emit("join_room", room);
    }
  }

  useEffect(() => {
    socket.on("receive_message", (data) => {
      setMessageReceived(data.message);
    });
  }, [socket]);
  return (
    <div className="App">
      <input placeholder="Room Number..." onChange={(event) => {
        setRoom(event.target.value);
      }}/>
      <button onClick={joinRoom}>join</button>
      <input placeholder="Message..." onChange={(event) => {
        setMessage(event.target.value);
      }}/>
      <button onClick={sendMessage}>send</button>
      <h1>Message:</h1>
      {messageReceived}
    </div>
  );
}

export default App;
