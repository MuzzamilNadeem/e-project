import Expo from "../model/expoModel.js";


const expoController = {

    addExpo: async (req, res) => {

        try {

            const {
                expoTitle, startDate, endDate, location, theme, booth, description, status
            } = req.body;



            const newExpo = await Expo.create({
                expoTitle: expoTitle, startDate: startDate, endDate: endDate,
                location: location, theme: theme, booth: booth, description: description, status: status, image: req.file ? req.file.filename : ""
            });
            if (req.io) req.io.emit('expo_updated', { type: 'created', expo: newExpo });
            res.send({ message: "Event inserted successfully", expo: newExpo });

        } catch (err) {
            console.log(err);
            res.status(500).json({ message: "Failed to insert event" });
        }
    },
    getExpo: async (req, res) => {
        try {
            const expo = await Expo.find();
            res.send({ message: "Events fetched successfully", expo });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Failed to fetch events" });
        }
    },

    deleteExpo: async (req, res) => {
        try {
            await Expo.deleteOne({ _id: req.params.id });
            if (req.io) req.io.emit('expo_updated', { type: 'deleted', id: req.params.id });
            res.send({ message: "Event deleted successfully" });
        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Failed to delete event" });
        }
    },

    updateExpo: async (req, res) => {
        try {
            const { editStatus, editLocation, editStartDate, editEndDate } = req.body;
            await Expo.updateOne({ _id: req.params.id }, { $set: { status: editStatus, location: editLocation, startDate: editStartDate, endDate: editEndDate } });
            if (req.io) req.io.emit('expo_updated', { type: 'updated', id: req.params.id });
            res.send({ message: "Event Updated Successfully" });
        } catch (err) {
            console.log(err);
            res.status(500).json({ message: "Failed to update event" });
        }
    }

    }

export default expoController;