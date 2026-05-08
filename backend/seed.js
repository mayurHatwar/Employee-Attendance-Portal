const { User, LeaveType } = require('./models');
const bcrypt = require('bcryptjs');

const seedDB = async () => {
  try {
    const hrCount = await User.count({ where: { role: 'HR' } });
    if (hrCount === 0) {
      const hashedPassword = await bcrypt.hash('admin123', 10);
      await User.create({
        username: 'admin',
        password: hashedPassword,
        role: 'HR'
      });
      console.log('Seeded initial HR user: admin / admin123');
    }

    const leaveTypeCount = await LeaveType.count();
    if (leaveTypeCount === 0) {
      await LeaveType.bulkCreate([
        { name: 'Casual', annualQuota: 12 },
        { name: 'Sick', annualQuota: 12 },
        { name: 'Earned', annualQuota: 15 }
      ]);
      console.log('Seeded initial Leave Types');
    }
  } catch (error) {
    console.error('Error seeding DB:', error);
  }
};

module.exports = seedDB;
