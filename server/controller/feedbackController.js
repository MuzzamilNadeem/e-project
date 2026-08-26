import Feedback from '../model/feedbackModel.js';

const feedbackController = {
    submit: async (req, res) => {
        try {
            const { name, email, category, subject, message } = req.body;
            const ticket = await Feedback.create({
                name,
                email,
                category,
                subject,
                message
            });
            if (req.io) req.io.emit('feedback_submitted', ticket);
            res.status(201).json({ message: 'Support ticket submitted successfully', ticket });
        } catch (err) {
            console.log(err);
            res.status(500).json({ message: 'Failed to submit feedback' });
        }
    },

    getAll: async (req, res) => {
        try {
            const tickets = await Feedback.find().sort({ createdAt: -1 });
            res.status(200).json(tickets);
        } catch (err) {
            console.log(err);
            res.status(500).json({ message: 'Failed to fetch feedback' });
        }
    }
};

export default feedbackController;
