const app = require('./app');
const env = require('./config/env');
const prisma = require('./config/db');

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

    prisma.$disconnect()
      .then(() => {
        console.log('Server and database connection closed');
      })
      .catch((prismaError) => {
        console.error('Error closing database connection:', prismaError);
        process.exitCode = 1;
      });
  });
}

process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
