import mongoose from "mongoose";

const sessionSchema = new mongoose.Schema({
    mentor: { type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
    },
    participants:[ { type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    status: { type: String, enum: ["active", "ended"], default: "active"},
}, {timestamps: true});

const Session = mongoose.model("session", sessionSchema);

export default Session;