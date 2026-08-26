import Expo from '../model/expoModel.js';
import Booth from '../model/boothModel.js';
import Schedule from '../model/scheduleModel.js';
import Auth from '../model/authModel.js';

const analyticsController = {
    getStats: async (req, res) => {
        try {
            const totalExpos = await Expo.countDocuments();
            const totalBooths = await Booth.countDocuments();
            const approvedBooths = await Booth.countDocuments({ booth_status: 'Approved' });
            const pendingBooths = await Booth.countDocuments({ booth_status: 'Pending' });
            const totalSessions = await Schedule.countDocuments();
            const totalExhibitors = await Auth.countDocuments({ auth_role: 'Exhibitor' });
            const totalAttendees = await Auth.countDocuments({ auth_role: 'Attendee' });
            const totalUsers = totalAttendees + totalExhibitors;

            res.status(200).json({
                totalExpos,
                totalBooths,
                approvedBooths,
                pendingBooths,
                totalSessions,
                totalUsers,
                totalExhibitors,
                totalAttendees,
                attendeeTraffic: [
                    { day: 'Day 1', count: 1420 },
                    { day: 'Day 2', count: 1850 },
                    { day: 'Day 3', count: 2100 },
                ],
                sessionPopularity: [
                    { topic: 'Keynote: AI & Quantum', attendees: 450 },
                    { topic: 'Clean Energy Microgrids', attendees: 320 },
                    { topic: 'Robotics & Automation', attendees: 290 },
                ]
            });
        } catch (err) {
            console.log(err);
            res.status(500).json({ message: 'Failed to fetch analytics' });
        }
    }
};

export default analyticsController;
