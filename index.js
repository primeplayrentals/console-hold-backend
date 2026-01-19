const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const stripe = require("stripe")(process.env.STRIPE_SECRET_KEY);

app.post("/create-intent", async (req, res) => {
    try {
        const { name, email, amount } = req.body;

        const paymentIntent = await stripe.paymentIntents.create({
            amount: amount,
            currency: "cad",
            capture_method: "manual", // HOLD ONLY
            payment_method_types: ["card"],
            description: `Deposit hold for ${name}`,
            receipt_email: email
        });

        res.json({ clientSecret: paymentIntent.client_secret });
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "Failed to create payment intent" });
    }
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Server running on port ${port}`));
