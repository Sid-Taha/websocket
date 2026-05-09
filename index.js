import express from 'express';
import { WebSocketServer } from 'ws';

const app = express();
const PORT = 8080;

const server = app.listen(PORT, ()=>{
    console.log(`🔌Server is running on port ${PORT}`);
})

const wss = new WebSocketServer({ server });

wss.on("connection", (webs, req)=>{
    // If behind ngrok / proxy, get forwarded IP
    const clientIP =
        req.headers["x-forwarded-for"] ||
        req.socket.remoteAddress;

     console.log(`🔌 New client connected from IP: ${clientIP}`);

    webs.on("message", (data)=>{
        console.log("✅ %s",data)

        webs.send("Thank you for your message!");
    })

   webs.on("close", ()=>{
        console.log("❌ WebSocket connection closed");
   })
})