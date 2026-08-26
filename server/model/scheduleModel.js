import mongoose from 'mongoose'

const scheduleSchema = new mongoose.Schema({
    expo: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Expo",
        required: true
    },
    eventDay: {
        type: String,
        required: true
    },
    sessionTopic: {
        type: String,
        required: true
    },
    speakerName: {
        type: String,
        required: true
    },
    speakerTitle: {
        type: String,
        required: true
    },
    time: {
        type: String,
        required: true
    },
    location: {
        type: String,
        required: true
    }
});

const Schedule = mongoose.model("Schedule", scheduleSchema);

export default Schedule;