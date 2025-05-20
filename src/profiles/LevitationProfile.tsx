import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useState, useEffect } from 'react';

function WebSocketChat() {
  const [ws, setWs] = useState(null);
  const [vcu, setVcu] = useState('A');
  const [messages, setMessages] = useState([]);
  const [inputMessage, setInputMessage] = useState('');

  useEffect(() => {
    // Connect to WebSocket server
    const websocket = new WebSocket('ws://172.20.10.3:8456');
    
    websocket.onopen = () => {
      console.log('Connected to WebSocket server');
    };

    websocket.onmessage = (event) => {
      var msg = event.data;
      // var int = (msg.split('{')[1]).split('}')[0];
      setMessages((prevMessages) => [...prevMessages, `Server: ${msg} Length: ${msg.length}`]);
    };

    websocket.onclose = (e) => {
      console.log('Disconnected from WebSocket server', e);
    };

    websocket.onerror = (error) => {
      console.error('AAAAAAAAAAAWebSocket error:', error);
    };

    setWs(websocket);
    

    // Cleanup on component unmount
    return () => {
      websocket.close();
    };
  }, []);

  const sendMessage = () => {
    if (ws && inputMessage.trim() !== '') {
      ws.send(`${vcu}+^${inputMessage}!^`);
      // ws.send((vcu).toString() + '^' + inputMessage.toString() + '^');
      setMessages((prevMessages) => [...prevMessages, `You: ${vcu}+^${inputMessage}!^`]);
      setInputMessage('');
    }
  };

  const handleKeyPress = (event) => {
    if (event.key === 'Enter') {
      sendMessage();
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '600px', margin: '0 auto' }}>
      <h2>WebSocket Chat</h2>
      {ws ? (
        <p style={{ color: 'green' }}>Connected to WebSocket server</p>
      ) : (
        <p style={{ color: 'red' }}>Not connected to WebSocket server</p>
      )}
      {messages && messages.length}
      <div 
        style={{
          height: '300px',
          overflowY: 'auto',
          border: '1px solid #ccc',
          padding: '10px',
          marginBottom: '10px'
        }}
        className='space-y-1'
      >
        {messages.map((msg, index) => {
          if(msg.startsWith('You:')) {
            return (
              <div className='w-fit ml-auto rounded-md px-1 py-1/2 bg-slate-200 text-black' key={index}>
                {msg}
              </div>
            );
          } else {
            return (
              <div className='w-fit mr-auto rounded-md px-1 py-1/2 text-left bg-blue-900' key={index}>
                {msg}
              </div>
              // null
            );
          }
        })}
      </div>
      <div style={{ display: 'flex', gap: '10px' }}>
        <Select defaultValue='A' onValueChange={setVcu}>
          <SelectTrigger>
            <SelectValue placeholder="Select a VCU" defaultValue="B" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="A">A VCU</SelectItem>
            <SelectItem value="B">B VCU</SelectItem>
            <SelectItem value="C">C VCU</SelectItem>
            <SelectItem value="D">D VCU</SelectItem>
            <SelectItem value="E">E VCU </SelectItem>
            <SelectItem value="F">F VCU</SelectItem>

          </SelectContent>
        </Select>
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Type a message..."
          style={{ flex: 1, padding: '5px' }}
        />
        <button 
          onClick={sendMessage}
          style={{ padding: '5px 15px' }}
        >
          Send
        </button>
      </div>
    </div>
  );
}

export default WebSocketChat;