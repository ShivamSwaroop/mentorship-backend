import Session from "../models/Session.js"

export const createSession = async (req, res) => {
    try{

        const session = await Session.create({
            mentor: req.user.userId,
            participants: [req.user.userId]
        });

        res.status(201).json({message: "session created", sessionId: session._id})
        }catch(error){
        return res.status(500).json({message: error.message});
    }
}

export const joinSession = async (req, res) => {
    try{
        const { sessionId } = req.params;

        const session = await Session.findById(sessionId);

        if(!session){
            return res.status(404).json({message: "Session not found"});
        }
        if(!session.participants.includes(req.user.userId)){
            session.participants.push(req.user.userId);
            await session.save();
        }
        res.json({
            message: "session joined",
            session,
        })

    }catch(error){
        return res.status(500).json({message: error.message});
    }
}

export const endSession = async (req, res) => {
    try {
        const { sessionId } = req.params;

        const session = await Session.findById( sessionId );
        if(!session){
            return res.status(404).json({message: "Session not found"});

        }
        session.status = "ended";
        await session.save();

        res.json({message: "Session ended"});
    }catch(error){
        return res.status(500).json({message: error.message});
    }
}