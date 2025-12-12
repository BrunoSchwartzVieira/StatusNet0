const express = require('express');
const bodyParser = require('body-parser');
const devicesRouter = require('./routes/devices');
const testsRouter = require('./routes/tests');

const app = express();
app.use(bodyParser.json());

app.use('/devices', devicesRouter);
app.use('/devices', testsRouter);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
