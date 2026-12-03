
import express from "express";
import { MongoClient } from "mongodb";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config();

const app = express();

app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000;

const client = new MongoClient(process.env.MONGO_URI);

let db;
let cart_collection;

// MongoDB connection
async function connectDB() {
    await client.connect();

    db = client.db("Users");

    cart_collection = db.collection("addtocart");

    await cart_collection.createIndex(
        { userId: 1, productId: 1 },
        { unique: true }
    );

    console.log("Database connected successfully");
}

// Home route
app.get("/", (req, res) => {
    res.send("Cart API is running");
});

// Add to Cart route
app.post("/addtocart", async (req, res) => {
    try {
        const { userId, productId, quantity } = req.body;

        // Validate input
        if (
            typeof userId !== "string" ||
            !userId.trim() ||
            typeof productId !== "string" ||
            !productId.trim() ||
            !Number.isInteger(quantity) ||
            quantity <= 0
        ) {
            return res.status(400).json({
                message: "Valid userId, productId and quantity are required"
            });
        }

        // Add product or increase existing quantity
        const result = await cart_collection.updateOne(
            { userId, productId },
            {
                $inc: { quantity: quantity }
            },
            { upsert: true }
        );

        if (result.upsertedCount > 0) {
            return res.status(201).json({
                message: "Product added to cart"
            });
        }

        return res.status(200).json({
            message: "Product quantity updated"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Internal server error"
        });
    }
});

// Start server after database connection
connectDB()
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.log("Database connection failed:", error);
        process.exit(1);
    });
