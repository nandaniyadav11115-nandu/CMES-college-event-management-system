const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./src/models/User');

// Load env vars
dotenv.config({ path: '../.env' });

const makeAdmin = async () => {
  const email = process.argv[2];

  if (!email) {
    console.error('Please provide an email address. Example: node make-admin.js you@college.edu');
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    const user = await User.findOne({ email });

    if (!user) {
      console.error(`User with email ${email} not found! Please register on the frontend first.`);
      process.exit(1);
    }

    user.role = 'admin';
    await user.save();

    console.log(`✅ Success! ${email} has been upgraded to an ADMIN.`);
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
};

makeAdmin();
