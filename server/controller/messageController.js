import Message from '../model/messageModel.js';

const messageController = {
    send: async (req, res) => {
        try {
            const { sender, senderRole, text, channel } = req.body;
            const message = await Message.create({
                sender,
                senderRole,
                text,
                channel: channel || 'General'
            });
            res.status(201).json(message);
        } catch (err) {
            console.log(err);
            res.status(500).json({ message: 'Failed to send message' });
        }
    },

    getAll: async (req, res) => {
        try {
            const messages = await Message.find().sort({ createdAt: 1 });
            res.status(200).json(messages);
        } catch (err) {
            console.log(err);
            res.status(500).json({ message: 'Failed to fetch messages' });
        }
    }
};

export default messageController;
