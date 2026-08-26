import Booth from "../model/boothModel.js";

const boothController = {
    apply : async(req, res) => {
        try {
            const { exhibitor, company, category, expo, description, docs, hall, type, price, size, assigned, status } = req.body;

            const newBooth = await Booth.create({
                booth_exhibitor : exhibitor,
                booth_company : company,
                booth_category : category,
                booth_expo : expo || "Default Expo",
                booth_description : description || "",
                booth_hall : hall || "Hall A",
                booth_type : type || "Standard",
                booth_price : price || "$2,200",
                booth_size : size || "10x10 ft",
                booth_assigned : assigned || "Unassigned",
                booth_status : status || (assigned && assigned !== "Unassigned" ? "Approved" : "Pending"),
                booth_docs : docs || []
            });

            if (req.io) req.io.emit('booth_updated', { type: 'applied', booth: newBooth });
            res.status(201).json({ message : "Booth Application Submitted", booth: newBooth });
        } catch (err) {
            console.log(err);
            res.status(500).json({ message: "Failed to submit booth application" });
        }
    },

    getAll : async(req, res) => {
        try {
            const applications = await Booth.find().populate("booth_exhibitor", "auth_name auth_email auth_role auth_company");
            res.send(applications);
        }
        catch(err){
            console.log(err);
            res.status(500).json({ message: "Failed to fetch booth applications" });
        }
    },

    approve : async(req, res) => {
        try {
            const { id } = req.params;

            const updated = await Booth.findByIdAndUpdate(
                id,
                { booth_status : "Approved" },
                { new : true }
            );

            if(updated){
                if (req.io) req.io.emit('booth_updated', { type: 'approved', booth: updated });
                res.send({message : "Application Approved", booth: updated});
            }
            else {
                res.status(404).send({message : "Application not found"});
            }
        }
        catch(err){
            console.log(err);
            res.status(500).json({ message: "Failed to approve application" });
        }
    },

    reject : async(req, res) => {
        try {
            const { id } = req.params;

            const updated = await Booth.findByIdAndUpdate(
                id,
                { booth_status : "Rejected" },
                { new : true }
            );

            if(updated){
                if (req.io) req.io.emit('booth_updated', { type: 'rejected', booth: updated });
                res.send({message : "Application Rejected", booth: updated});
            }
            else {
                res.status(404).send({message : "Application not found"});
            }
        }
        catch(err){
            console.log(err);
            res.status(500).json({ message: "Failed to reject application" });
        }
    },

    assignBooth : async(req, res) => {
        try {
            const { id } = req.params;
            const { boothNumber, hall, type, price, size, status } = req.body;

            const updateFields = { booth_assigned : boothNumber };
            if (status) updateFields.booth_status = status;
            else updateFields.booth_status = "Approved";
            if (hall) updateFields.booth_hall = hall;
            if (type) updateFields.booth_type = type;
            if (price) updateFields.booth_price = price;
            if (size) updateFields.booth_size = size;

            const updated = await Booth.findByIdAndUpdate(
                id,
                updateFields,
                { new : true }
            );

            if(updated){
                if (req.io) req.io.emit('booth_updated', { type: 'assigned', booth: updated });
                res.send({message : "Booth Assigned Successfully", booth: updated});
            }
            else {
                res.status(404).send({message : "Application not found"});
            }
        }
        catch(err){
            console.log(err);
            res.status(500).json({ message: "Failed to assign booth" });
        }
    },

    unassignBooth : async(req, res) => {
        try {
            const { id } = req.params;

            const updated = await Booth.findByIdAndUpdate(
                id,
                { booth_assigned : "Unassigned", booth_status: "Pending" },
                { new : true }
            );

            if(updated){
                if (req.io) req.io.emit('booth_updated', { type: 'unassigned', booth: updated });
                res.send({message : "Booth Unassigned Successfully", booth: updated});
            }
            else {
                res.status(404).send({message : "Application not found"});
            }
        }
        catch(err){
            console.log(err);
            res.status(500).json({ message: "Failed to unassign booth" });
        }
    },

    updateDetails : async(req, res) => {
        try {
            const { id } = req.params;
            const { products, staff, description } = req.body;

            const updated = await Booth.findByIdAndUpdate(
                id,
                {
                    ...(products && { booth_products: products }),
                    ...(staff && { booth_staff: staff }),
                    ...(description && { booth_description: description })
                },
                { new : true }
            );

            if(updated){
                if (req.io) req.io.emit('booth_updated', { type: 'updated_details', booth: updated });
                res.send({message : "Booth details updated successfully", booth: updated});
            } else {
                res.status(404).send({message : "Application not found"});
            }
        } catch(err) {
            console.log(err);
            res.status(500).json({ message: "Failed to update booth details" });
        }
    },

    deleteBooth : async(req, res) => {
        try {
            const { id } = req.params;
            await Booth.findByIdAndDelete(id);
            if (req.io) req.io.emit('booth_updated', { type: 'deleted', id });
            res.send({message : "Booth Application Deleted"});
        }
        catch(err){
            console.log(err);
            res.status(500).json({ message: "Failed to delete booth application" });
        }
    }
}

export default boothController;