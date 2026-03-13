import dotenv from "dotenv";
import connectToDB from "./config/database.js";
import app from "./app.js"
dotenv.config();
const PORT = 3000;


app.listen(PORT, () => {
    connectToDB();
    console.log(`Server running on localhost ${PORT}`);
});





