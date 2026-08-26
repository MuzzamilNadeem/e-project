import mongoose from 'mongoose'

const expoSchema = new mongoose.Schema({

    expoTitle: {

        type: "String",
        required: true

    },
    startDate: {

        type: "String",
        required: true

    },
    endDate: {
        type: "String",
        required: true
    },
    location: {
        type: "String",
        required: true
    },
    theme: {
        type: "String",
        required: true
    },
    booth: {
        type: "Number",
        required: true,
        min: 30,
        max: 50
    },
    description: {
        type: "String",
        required: true
    },
    image: {
        type: "String",
    },
    status: {
        type: "String",
        required: true,
        enum: ["Active", "Upcoming", "Draft"]
    },


});

const Expo = mongoose.model("Expo", expoSchema);

export default Expo;
