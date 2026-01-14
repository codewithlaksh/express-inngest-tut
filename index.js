import "dotenv/config";

import express from "express";
import { serve } from "inngest/express";
import { inngest, functions } from "./inngest/index.js";
import { User } from "./models/User.js";
import { connectDB } from "./db/index.js";
const app = express();
const port = process.env.PORT || 8080;

connectDB()
    .then(() => {

        app.use(express.json());
        app.use(express.urlencoded({ urlencoded: true }));

        app.get('/api/hello', function (req, res, next) {
            inngest.send({
                name: "test/api.hello",
                data: {
                    channel_name: "CodeWithLaksh"
                }
            }).catch(err => next(err));
            res.send({
                message: 'Event sent!'
            })
        });

        app.post('/api/auth/signup', async function (req, res, next) {
            const { email, password } = req.body;
            let success = false;

            if (
                [email, password].some(field => field?.trim() === "")
            ) {
                res
                    .status(400)
                    .json({ message: "All fields are required!", success })
            } else {
                await User.create({ email, password });

                inngest.send({
                    name: "auth/api.signup",
                    data: { email }
                }).catch(err => next(err));

                res.send({
                    message: 'Your account has been created!'
                })
            }
        });

        app.use("/api/inngest", serve({ client: inngest, functions }));

        app.listen(port);

    })
    .catch(err => {
        console.log(err);
        process.exit(1);
    })