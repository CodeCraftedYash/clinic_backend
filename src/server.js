const app = require('./app');
const env = require('./config/env');
const pool = require('./config/db');

const server = app.listen(env.PORT, () => {
  console.log(`Server listening at http://localhost:${env.PORT}`);
});

let shuttingDown = false;

function shutdown() {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  server.close((error) => {
    if (error) {
      console.error('Error closing server:', error);
      process.exitCode = 1;
    }

    pool.end()
      .then(() => {
        console.log('Server and database pool closed');
      })
      .catch((poolError) => {
        console.error('Error closing database pool:', poolError);
        process.exitCode = 1;
      });
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
