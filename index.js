import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import {connectDB} from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import sessionRoutes from "./routes/sessionRoutes.js";
import { Server } from "socket.io";
import http from "http";
import { start } from "repl";


dotenv.config();

const app = express();
 app.use(cors({
    origin: process.env.CLIENT_URL,
   credentials: true,
}));
 app.use(express.json());

 app.get("/", (req, res)=>{
    res.json({message: "API is running"})
 });
 app.use("/api/auth", authRoutes);
 app.use("/api/session", sessionRoutes);

 const server = http.createServer(app);

 const io = new Server(server, {
   cors: {
      origin: process.env.CLIENT_URL,
      methods: ["GET", "POST"],
      credentials: true
   }
 });

 io.on("connection", (socket)=>{
   console.log("User Connected: ", socket.id);

   socket.on("join-session", (sessionId) => {
     socket.join(sessionId);

     const room = io.sockets.adapter.rooms.get(sessionId);
     const numClients = room ? room.size : 0;
     console.log("Users in room:", numClients);

     if (numClients === 2) {
       io.to(sessionId).emit("ready");
     }
   });

   socket.on("send-message", ({ sessionId, message, sender, senderId })=>{
      io.to(sessionId).emit("receive-message", { sessionId, message, sender, senderId, time: new Date().toISOString()});
   });
   socket.on("offer", ({ sessionId, offer })=> {
      socket.to(sessionId).emit("offer", offer)
   });
   socket.on("answer", ({ sessionId, answer })=>{
      socket.to(sessionId).emit("answer", answer);
   });
   socket.on("ice-candidate", ({ sessionId, candidate})=>{
      socket.to(sessionId).emit("ice-candidate", candidate)
   });
   socket.on("disconnect", () => {
     console.log("user disconnected", socket.id);
   });
 });
 connectDB();

 server.listen(process.env.PORT, ()=>{
    console.log(`Server is running on port ${process.env.PORT}`);
 })
