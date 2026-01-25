import mongoose from "mongoose";

const whiteboardSchema = new mongoose.Schema({
    roomId: {
        type: String,
        required: true,
        unique: true 
    },
    title: {
        type: String,
        default: "Untitled Board"
    },
    owner:{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    collaborators: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    elements: [{
        type: {
            type: String,
            enum: ['line', 'rectangle', 'circle', 'text'],
            required: true
        },
        // Using a Flexible object for coordinates, colors, and thickness
        properties: {
            points: [Number],
            x: Number,
            y: Number,
            width: Number,
            height: Number,
            stroke: { type: String, default: '#000000' },
            strokeWidth: { type: Number, default: 2 },
            fill: String,
            text: String
        }
    }]
}, { timestamps: true });

whiteboardSchema.index({ roomId: 1 });

const Whiteboard = mongoose.model("Whiteboard", whiteboardSchema)

export default Whiteboard;