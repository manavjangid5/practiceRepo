const express = require('express');
const cors=require('cors');

const app = express();

const corsoptions={
    origin: "http://localhost:4000",
}
app.use(cors(corsoptions));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.get("/", (req,res) => {
    res.send("home");
})
app.post("/data", async (req,res) => {

    try {
        const forCurr = req.body?.forCurr || "usd";
        const data = await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${forCurr}.json`);
        const response=await data.json();
        res.send({
            message: "true",
            data:response[forCurr]
        })
        // res.send("Hi");
    } catch (error) {
        res.send({
            message: error.message,
            data:{}
        })
    }
})


app.listen(5000, () => {
    console.log("Server running on 5000");
});