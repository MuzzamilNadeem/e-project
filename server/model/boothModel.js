import mongoose from 'mongoose'

const boothSchema = new mongoose.Schema({
    booth_exhibitor : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "Auth",
        required : true
    },

    booth_company : {
        type : String,
        required : true
    },

    booth_category : {
        type : String,
        required : true
    },

    booth_expo : {
        type : String,
        required : true
    },

    booth_assigned : {
        type : String,
        default : "Unassigned"
    },

    booth_status : {
        type : String,
        default : "Pending"
    },

    booth_description : {
        type : String
    },

    booth_hall : {
        type : String,
        default : "Hall A"
    },

    booth_type : {
        type : String,
        default : "Standard"
    },

    booth_price : {
        type : String,
        default : "$2,500"
    },

    booth_size : {
        type : String,
        default : "10x10 ft"
    },

    booth_products : [
        {
            name: { type: String },
            category: { type: String }
        }
    ],

    booth_staff : [
        {
            name: { type: String },
            role: { type: String }
        }
    ],

    booth_docs : {
        type : [String],
        default : []
    }
}, { timestamps: true });

const Booth = mongoose.model("Booth", boothSchema);

export default Booth;