
const mongoose = require("mongoose");

const ATLAS_HOSTS = [
  "ac-u3bjlws-shard-00-00.ljbkofu.mongodb.net:27017",
  "ac-u3bjlws-shard-00-01.ljbkofu.mongodb.net:27017",
  "ac-u3bjlws-shard-00-02.ljbkofu.mongodb.net:27017",
];

function buildConnectionString(originalURI) {
  if (!originalURI.startsWith("mongodb+srv://")) {
    return originalURI;
  }

  const match = originalURI.match(
    /^mongodb\+srv:\/\/([^/]+)(\/[^?]*)?(\?.*)?$/
  );

  if (!match) {
    throw new Error("Could not read the MongoDB connection string.");
  }

  const authority = match[1];
  const atIndex = authority.lastIndexOf("@");

  // Preserve your existing username and password without displaying them.
  const credentials =
    atIndex >= 0 ? authority.slice(0, atIndex + 1) : "";

  const databasePath = match[2] || "/";
  const queryString = match[3] ? match[3].slice(1) : "";

  const options = new URLSearchParams(queryString);

  // Values confirmed by your Atlas DNS records.
 options.set("authSource", "admin");
options.set("replicaSet", "atlas-i1mzjm-shard-0");
options.set("retryWrites", "true");
options.set("w", "majority");
options.set("tls", "true");

  return (
    "mongodb://" +
    credentials +
    ATLAS_HOSTS.join(",") +
    databasePath +
    "?" +
    options.toString()
  );
}

async function connectDatabase() {
  const mongoURI =
    process.env.MONGO_URI || process.env.MONGODB_URI;

  if (!mongoURI) {
    throw new Error(
      "MongoDB connection string is missing. Check backend/.env"
    );
  }

  console.log("Connecting to MongoDB Atlas using verified hosts...");

  try {
    const connectionString = buildConnectionString(mongoURI);

    await mongoose.connect(connectionString, {
      serverSelectionTimeoutMS: 20000,
      connectTimeoutMS: 20000,
    });

    console.log("MongoDB connected successfully");

    return mongoose.connection;
  } catch (error) {
    console.error("MongoDB connection failed:");
    console.error(error.message);
    throw error;
  }
}

module.exports = connectDatabase;
