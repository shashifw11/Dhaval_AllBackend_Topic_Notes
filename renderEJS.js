// in html file lets say we have data statically but its not might be data statically it my be dynamically.

// now there are tow ways of doing this . 

// one you create script tag and fetch the data and after getting data from backend you create the html inside the javascript tag. so it will get little confusing and time consuming. because it is not look as html and looks lots javascrit syntax.

// to avoid all these things like using javascript to getting data , we will be using something called EJS .
// EJS is nothing but something like when you create a file called index.ejs , that file does not render directly as html file . 
// so EJS file is compiled by express  , so it will read the and do appropriate substitution and after that it will send to the browser for updating the browser.
// so you can that easally add dynamica value and make every thing simple and easy  .

//////// so that is goal why we are learning ejs /////////

// How would you render frontend using EJS . 

// install EJS   => npm i ejs 

// come to index.js and write app.set("view engine" , "ejs") ;  => we are telling express that all the frontend for this ("view engine") application will be return in ejs ,

// now you are ready to delever frontend but where will be put frontend code . 

// so come outside the src directory and create a folder name called views

// express will looks for frontend files inside views folder .

// inside views folder we create first file called index.ejs 

// ./views/index.js
// create your html doctype inseide index.ejs file. 
// now how will be trigred this frontend in backend , this frontend will get trigred by one of the api call 

// router.get("" , crudController(User).get) ; => here for get call of this crud we need to display frontend . so what can i do lets see.

// router.get("" , crudController(User , "index").get) ;  // here we will tell the crid controller where the file will be. and which html file we need to load.

// in the crud.controller.js  we are giving the file name in second argument fo  crudController() ; 

 
//  module.exports = (model , page == null)=>{     // here we accepting the second arrgument as page // if nothing will pass it will default null . 
//     get : getAll(model , page) ;             // in this get i will get the page 
// }

// now here in getAll function we want to return the page so we put res.render("index")  index is name of page or file.
// previously we return the json but now in getAll function i want to return render the page or file when getAll function call.
// // path of the file is relative to the view directory
const getAll = (model) =>(req,res)=>{
    try{
        const items = await model.find().lean().exec() ; 
         return res.render("index") ;          // here we that file which is inside the views directory so that express is directly go inside the views directory.
    } catch(err){                               
        return res.status(400).send(err.message);
    }
  }

// so now i want to run the command so first we run the server npm run server 
// for running frontend take the url http://localhost:2345/users   now your front end will runs .

// render means nothing like showing .

//  there are five REST methods 
// 1) showing all users
// 2) showing a single user 
// 3) creating a user 
// 4) updating a user
// 5) deleting a user

// but if you are also going the build frontend then there are two more methods 
// 6) display the form to create the user 
// 7) display a form to edit a user 

// there are 7 methods if you are going to build frontend along with your backend in same frame work 






