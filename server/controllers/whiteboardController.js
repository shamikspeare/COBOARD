import {nanoid} from 'nanoid';
import Whiteboard from "../models/Whiteboard.js";

export const createWhiteboard = async (req, res) => {
    try {
        const roomId = nanoid(10); 
        const newWhiteBoard = await Whiteboard.create({ 
            roomId,
            title: req.body.title || "Untitled Board", 
            owner: req.user._id,
            elements: []
        });
        res.status(201).json({ message: "Whiteboard created successfully", 
            roomId: newWhiteBoard.roomId, 
            whiteboard: newWhiteBoard});
    } 
    catch(error){
        console.error("Error creating whiteboard:", error);
        return res.status(500).json({ message: "Server error" });
    }
}

export const getUserWhiteboards = async (req, res) => {
    try {
        const whiteboards = await Whiteboard.find({ owner: req.user._id })
        .sort({updatedAt: -1})
        .lean(); // sends raw data, remove later if needed
        res.status(200).json(whiteboards);
    } catch (error) {
        console.error("Error fetching whiteboards:", error);
        return res.status(500).json({ message: "Server error" });
    }
}

export const deleteWhiteboard = async (req, res) => {
    try {
        const { roomId } = req.params;
        const whiteboard = await Whiteboard.findOneAndDelete({ roomId, owner: req.user._id });
        if (!whiteboard) {
            return res.status(404).json({ message: "Whiteboard not found" });
        }
        res.status(200).json({ message: "Whiteboard deleted successfully" });
    } catch (error) {
        console.error("Error deleting whiteboard:", error);
        return res.status(500).json({ message: "Server error" });
    }
}