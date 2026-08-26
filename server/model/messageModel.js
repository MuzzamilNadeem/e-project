import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
    sender: {
        type: String,
        required: true
    },
    senderRole: {
        type: String,
        default: 'Exhibitor'
    },
    text: {
        type: String,
        required: true
    },
    channel: {
        type: String,
        default: 'General'
    }
}, { timestamps: true });

const Message = mongoose.model('Message', messageSchema);

export default Message;
