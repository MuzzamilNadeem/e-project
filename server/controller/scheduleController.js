import Schedule from "../model/scheduleModel.js";

const scheduleController = {

    addSchedule : async (req , res) => {
        try {
            const {
               expoId, eventDay , sessionTopic , speakerName , speakerTitle , time , location
            } = req.body;

            const newSchedule = await Schedule.create({
                expo: expoId,
                eventDay: eventDay,
                sessionTopic: sessionTopic,
                speakerName: speakerName,
                speakerTitle: speakerTitle,
                time: time,
                location: location
            });
            if (req.io) req.io.emit('schedule_updated', { type: 'created', schedule: newSchedule });
            res.send({message : "session inserted successfully", schedule: newSchedule})
        } catch (err) {
            console.log(err);
            res.status(500).json({ message: "Failed to insert session" });
        }
    },

    getSchedule : async (req , res) => {
        try {
            const schedule = await Schedule.find().populate("expo", "expoTitle theme startDate endDate location");
            res.send({message : "Sessions fetched successfully" , schedule})
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Failed to fetch sessions" });
        }
    },

    updateSchedule : async (req , res) => {
        try {
            const {editDay , editLocation, editTime} = req.body;
            await Schedule.updateOne({_id: req.params.id}, {$set : {eventDay : editDay, location : editLocation , time : editTime}});
            if (req.io) req.io.emit('schedule_updated', { type: 'updated', id: req.params.id });
            res.send({message : "Session Updated Successfully"});
        } catch (err) {
            console.log(err);
            res.status(500).json({ message: "Failed to update session" });
        }
    },

    deleteSchedule : async (req , res) => {
        try {
            await Schedule.deleteOne({_id : req.params.id});
            if (req.io) req.io.emit('schedule_updated', { type: 'deleted', id: req.params.id });
            res.send({message : "Session deleted successfully"})
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Failed to delete session" });
        }
    },
}

export default scheduleController;