import app from "./app.js";
import connectDB from "./config/database.js";

const port = process.env.PORT || 3000;


connectDB();

app.listen(port, () => {
    console.log(`Server is running on port http://localhost:${port}`);
    console.log(`Health Check: http://localhost:${port}/health`);
    console.log(`Cors allowed for: ${process.env.CLIENT_URL}`);
});