// mongoDB advance (1:29)

// for intracting mongodb with express we need mongoose 

// npm i mongoose 

// index.js

const express = require("express"); 
const mongoose = require("mongoose");  

// 3 step 
// 
// build schema 
// build model

// connecting mongodb with express.
const connect = ()=>{
    return mongoose.connect("mongodb://127.0.0.1:27017/web13") // url of mongodb localhost .
}

// schema 
// go to document and see ahat are field we have like first_name , age , last_name , email, gender . 
const userSchema = new mongoose.Schema({
    first_name : {type : String , required :true},
    last_name : {type : String , required :false},
    email : {type : String , required :true}, 
    gender : {type : String , required :false, default : male}, 
    age : {type : Number , required : true}, 
})
 // schecma is a constructor function which will take value for its fileds. 
 // and return object whcih will store in database mongodb with the help of mongoose.

 // above constroctor function will take object as an argumemt.

 // here mongoose.schema is function where we pass an object and that object have filed and value.
// so basicaly it is a cunstroctor function which returns an object. 

// when ever we create document using mongoose when ever we did not provide
// any of those filed which required is true than and document get faild , it shows error.

// we will write all schema here and this mongoose will go head and create the collection for us. 
// mongoose will create collection with these fields . 


// model  // model is nothing but neet way of doing db.users
const User = mongoose.model("user" ,userSchema )

// here we can put any name of variable but normaly we keep it singular
// what ever your collection name is  and start with capital letter. 
//because it is class. like our collection is users and we keep it User , so this how name of model.

// mongoose.model take two arguments first is collection name , second
// so normaly we inter it singular like "user" and mongoose make it plural like "users".
// so waht ever we doing will work with the users  collection inside mongodb.

// so here we are in express so we are trying to create a connection from express to mongodb.

// now the bluprient that it follow is second argument like userSchema.
// conclution :- here User model will going to connect users collection and bluerient whcih follow is userSchema.



const app = express() ; 

app.get("/users", async (req,res)=>{  // whenever we do anything in mongodb it is always a promise.
    const users = await User.find().lean().exec() 
      // User.find == db.users.find() and that is always return mongoose object.
      // so we need json object  so .lean() convert mongoose object in json object.
      //  User.find() is not a proper promise because mongoose is does not
      // know after User.find() you apply anything else or not , so it does not return proper promise we call the thanable. 
      // .exec() is convert thenable promise into proper promise .
    
      return res.send(users);  // what ever you recived from above code you will send it to response of app.get
})

app.listen(2345, async()=>{
    await connect () ;            // here connect is a promise so we appply async and await.
    console.log("listning port 2345")
})

// now we run server npm run server

// come back to postman and select method : get 
// url http://localhost:2345/users   
// click send than it shows you all data which you find by db.users.find().lean().exec() 
