// it is very very difficult to write whole code in one line because it very hard to mange it in one file .
// if you make one mistake in your code your intire  project will start fail.
// if you guys are work in team then every time your team member commit then its changes everytime then its make disturbed in your code . 
// so for skip this type of issues we use moduler approch and MVC is the one of moduler approach.
// M => module , V=> view , c=> controller 
// M => is your model whcih is busseness realted stuff , basically it is your mongoose realted stuff.
// V => this is for views which is your front related code . 
// C => where you have to write your all of your route handler.

const express = require("express");   // this is something related to server 
const mongoose = require("mongoose");    // this is something realted to database //  this is something like driver of database. 

const connect = () => {               // here we have connect server to database .   this is called as a confugration setup.
    return mongoose.connect("mongoodb://127.0.0.1:27017/web13");
} 

// create src folder and create one more folder inside it called config. and there i will create a file called db.js

// db.js 
const mongoose = require("mongoose");
const { userInfo } = require("os");
module.export = ()=>{              
    return mongoose.connect("mongoodb://127.0.0.1:27017/web13");
} 

//and import in in indexe.js  like 
// const connect = require("./configs/db")
// inside src folder we put our index.js file and config folder and inside config we put db.js file.
// and also we should chanege server addresh "server" : "nodemon src/index" ; 
//  inside src we will create one more folder called model and inside it we create a file called user.model.js , commect.model.js , post.model.js,tag.model.js 

//user.model.js 

  const mongoose = require("mongoose") ;

  const userSchema = new mongoose.Schema({
    first_name : {type :String  , required : true}, 
    last_name : {type : String  , required : false}, 
    email : {type : String  , required : true},
    gender : {type : String  , required : false , default : "Male"}, 
    age : {type : Number , required : true}
  } , {
     versionKey : false , 
       timestamps : true
  })

  module.exports = mongoose.model("user" , userSchema) ; 

  // import in index.js file 
  // const User = require("./model/user.model")

  // same things happen for all module . 



  // create a another folder called controllers and inside it create a file called user.controller.js
  // user.controller.js
    
  const express = require("express") ;   // import express.

  const User = require("../model/user.model") ; // here we have import model User from model folder.
            // now there is no need to import it in index.js file because model use here so we can not import it in index.js file. 

  const router = express.Router() ;   // now from express we are going to take only Router realted functionality .
                 // router have all http realted methods like get,post,delete,patch,put
  // here app.get and all like routing realted things so we can add router instead of app because app is a large object so we do need to to import it from index.js.
  //  these are routing related functionality.
 
  // because express already found "/users" by the help of app.use("/users" , userController) so again we do need use route "/users" in controller also . so now it is looking for "/" or nothing.


  router.get("/users", async (req,res)=>{  // whenever we do anything in mongodb it is always a promise.
    const users = await User.find().lean().exec()

    return res.send(users); 
})


router.post("/users" , async (req,res)=>{
    try{
        const user = await User.create(req.body);  // this is created the user    // User.create(req.body) means only allowing fields that are there in the schema.
                // this create function is given to us by mongoose and we are the passing what ever the use send. user send json data and router.use(express()) convert it js object
                 // here req.body is whatever we pass from postman so what mongoose do whatever fields we are difine in schema , mongoose will create a user object with those filed.               
         return res.status(201).send(user) ;   // and that user will comes into the const user and that user we are returning with the status code 201.        
    }catch(err){                  // mongoose ignore the fields that are not present in the schema , like if we pass middle_name through post man it will not added in data base. it will rejected by mongoose.
        return res.status(500).send(err.message) 
    }
})

router.get("/users/:id" , async (req,res)=>{
    try{
        const user = await User.create(req.params.id).lean().exac() ; 
          return res.status(200).send(user);
    } catch(err){
           return res.status(err.message);
    }
})

router.patch("users/:id" , async(req,res)=>{
    try{
        const user = await User.findByIdAndUpdate(req.params.id , req.body , {new : true}).lean().exec() ;  // first argument is find the id and second argument is what you wabt to update , and the third argument is when you update the document then after update fetch the updated document and show the updated document.
           return res.status(201).send(user);
    }catch(err){
            return res.status(500).send(err.message) ;
    }
})  

router.delete("users/:id" , async(req,res)=>{
    try{
        const user = await User.findByIdAndDelete(req.params.id).lean().exec() ;  
           return res.status(200).send(user);
    }catch(err){
            return res.status(500).send(err.message) ;
    }
})

module.exports = router 

 // so after adding route insted of app express going to find model and route to run crud 
  // but in place of model we write router , so in that case we add some aditional things in index.js file in app 

 
 // index.js 
 const userController = require("./controller/user.controller") ;   // import userController in index.js file
 app.use("/users" , userController) // we have to tell express expilicitly that whenever the route start with "/users" you need to start go userController file and find the exact route.


  // after refactoring index.js file look like 

  // index.js 

  const express = require("express") ; 
  const connect = require("./configs/db") ; 

  const userController = require("./controllers/user.controller");
  const tagController = require("./controllers/tag.controller");
  const postController = require("./controllers/post.controller");
  const commentController = require("./controllers/comment.controller"); 


  const app = express() ; 

  app.use(express.json()) ; 

  app.use("/users" , userController)
  app.use("/tags" , userController)
  app.use("/posts" , userController)
  app.use("/comments" , userController) ; 

  app.listen(2345 , async()=>{
    try{
        await connect() ; 
        console.log("listning port 2345");
    }catch(err){
        console.log(err.message);
    }
  })


  // now create another file server.js and paste listen part inside it and import all index file inside it  and config file inside it.
 // and inside package.json {"server"  : "nodemon src.server"}  write; 

  const app = require("./index") ; 
  const connect = require("./config/db") ; 

  app.listen(2345 , async()=>{
    try{
        await connect() ; 
        console.log("listning port 2345");
    }catch(err){
        console.log(err.message);
    }
  })


  ////////////////////////////// learn some advance stuff but need not to do compulsory ///////////////////////

  //(1:03) 

  // create another file inside src file name crud.controller.js

  //crud.controller.js

  