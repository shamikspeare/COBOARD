import { useRef, useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import CanvasComponent from '../whiteboard/canvas/CanvasComponent.jsx'
import Toolbar from '../components/whiteboard/Toolbar.jsx'
import { io } from "socket.io-client";

const Whiteboard = () => {

  const { roomId } = useParams();
  const socketRef = useRef(null);


  useEffect(() => {
    const socket = io("http://localhost:3000");
    socketRef.current = socket;

    socket.emit("join-room", roomId);

    return () => {
      socket.emit("leave-room", roomId);
      socket.disconnect();
    };

  }, [roomId]);

  const [activeTool, setActiveTool] = useState('brush');
  const [colorState, setColorState] = useState('hsl(0, 0%, 100%)');
  const [brushWidth, setBrushWidth] = useState(5);

  return (
    <div className='relative w-screen h-screen'>
      <Toolbar activeTool={activeTool} setActiveTool={setActiveTool} colorState={colorState} setColorState={setColorState} brushWidth={brushWidth} setBrushWidth={setBrushWidth} />
      <CanvasComponent roomId={roomId} activeTool={activeTool} setActiveTool={setActiveTool} colorState={colorState} brushWidth={brushWidth} />
    </div>
  )
}

export default Whiteboard
