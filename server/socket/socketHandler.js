
const socketHandler = (io) =>{
    io.on('connection', (socket) => {
        console.log(`📡 New Connection: ${socket.id}`);

        // joining room 
        socket.on("join-room", (roomId) => {

            const currentRooms = Array.from(socket.rooms); // convert Set to Array

            // 2. Leave all previous rooms (except their own private ID)
            currentRooms.forEach((room) => {
                if (room !== socket.id) {
                    socket.leave(room);
                }
            });
            
            socket.join(roomId);
            console.log(`👤 User ${socket.id} entered room: ${roomId}`);

            // Notify the room that someone joined
            socket.to(roomId).emit("user-joined", { userId: socket.id });
        });

        // handling drawing data
        socket.on('draw', (data)=>{
            socket.to(data.roomId).emit('draw-data', data); 
        })
        
        // handling chat messages
        socket.on('send-message', (data)=>{
            socket.to(data.roomId).emit('recieve-message', data);
        })

        // leaving room
        socket.on("leave-room", (roomId) => {
            socket.leave(roomId);
            console.log(`👋 User ${socket.id} left room: ${roomId}`);
        });

        // handling disconnection
        socket.on("disconnect", () => {
            console.log(`❌ User Disconnected: ${socket.id}`);
        });
    }
)};

export default socketHandler;