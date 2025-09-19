import prisma from "store/client";
import express, { json } from "express";

const app = express();
app.use(json());

app.post("/users/signup", async (req, res) => {
    const user = req.body;

    const signedUpUser = await prisma.users.create({
        data: {
            email: user.email,
            password: user.password,
            name: user.name,
            age: user.age
        }
    })

    res.status(200).json(signedUpUser);
})