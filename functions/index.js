const { onSchedule } = require('firebase-functions/v2/scheduler');

const admin = require('firebase-admin');
admin.initializeApp();

const wordleApi = 'https://www.nytimes.com/svc/wordle/v2/';

exports.wordleGetWord = onSchedule('every day 23:00', async event => {
  const today = new Date().toISOString().split('T')[0];

  const worldRequestData = await fetch(`${wordleApi}${today}.json`).then(res =>
    res.json(),
  );

  await admin
    .firestore()
    .collection('wordle')
    .doc('today')
    .set(worldRequestData);
});
