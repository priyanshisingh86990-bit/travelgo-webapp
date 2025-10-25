const mongoose=require("mongoose");
const initData=require("./data.js");
const listing=require("../models/listing.js");

const MONGO_URL = "mongodb://127.0.0.1:27017/travelgo";

main()
    .then(() => {
        console.log("connected to DB");
    })
    .catch((err) => {
        console.log(err);
    })
async function main() {
    await mongoose.connect(MONGO_URL);
}

const initDB=async ()=>{
    await listing.deleteMany({});
    initData.data=initData.data.map((obj)=>({...obj,owner:"68f9176c06419cdda44d1983",}));
    await listing.insertMany(initData.data);
    console.log("Data was initialized");
}

initDB();