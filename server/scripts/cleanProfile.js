const mongoose = require('mongoose');

async function cleanDB() {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/hetvi_portfolio';
  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB for cleaning...');
    const result = await mongoose.connection.collection('profiles').updateMany(
      {},
      { $unset: { phone: 1, location: 1 } }
    );
    console.log('Successfully updated profiles collection:', result);

    const doc = await mongoose.connection.collection('profiles').findOne({});
    console.log('Cleaned Profile Document:', doc);
    process.exit(0);
  } catch (err) {
    console.error('Error cleaning DB:', err);
    process.exit(1);
  }
}

cleanDB();
