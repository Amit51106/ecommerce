const express =
  require("express");

const mongoose =
  require("mongoose");

const cors =
  require("cors");

require("dotenv").config();

const app = express();

// Middleware
app.use(cors());

app.use(express.json());

// MongoDB Connection
mongoose.connect(
  "mongodb+srv://anirudhsingh5687:mahi7781@my-project.bjfabpo.mongodb.net/?appName=My-Project"
)

.then(() => {

  console.log(
    "MongoDB Connected"
  );

})

.catch((err) => {

  console.log(err);
});

// Routes
const authRoutes =
  require("./routes/authRoutes");

app.use(
  "/api",
  authRoutes
);

// Server
app.listen(5000, () => {

  console.log(
    "Server Running On Port 5000"
  );
});