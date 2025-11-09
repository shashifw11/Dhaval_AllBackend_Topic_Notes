// we want to use express and express is an npm package

// npm i express 

// inside package.json we new key called dependency and inside we have express package.

// when we install any dependencies and when we go to node module we see , that dependeni 
// have also package.json inside it and inside that package,json there are another so 
// many dependencies installed so when we install one dependencies there are so many 
// another depencies are install together. 

// what is the diffrence between dependency and devDependency

// dependencies :- dependencies is used for all of the invoriment , what ever package inside the dependencies  it will run with all of the invoriment.

// devDependencies :- only run in local invoriment it could not run in all invoriment. these will not run in your production invoriment.

// what is invoriment :- 

// create index.js and run add "server" : "nodemon index" 
// run server npm run server 

// index.js 
 const express = require("express") ;  //import express module from Node.
// note :- core module and third party module just have the name of the module , no need to path  required. that is why we are just writing express insted of there path.
// here what node will do , first it will check its core module to see there os module called express if not it will check node module if it finds express its fine other wise it will through error.

console.log(express) // it is basically a function means express is a function.

// we will have to run this function 

const app = express() ; // we will run this express and that is function but when we run this function we will get app object . 
// what ever the express have it is inside the app object.
// app is convenction for the name of variable , so who ever use express mostly use app as name of variable.

// we remember yesterday we will doing server.listen but here we will do app.listen
 app.listen(2345,()=>{  // here basicall we will run the app when that port 2345 will trigred
    console.log("Listen on port 2345")   // here we will giving port 2345 and optionaly giving call back function like if port trigred then call back function also trigre.
 })        // this will start your express server on port 2345

 // so we have this much set up you have your express application running on port 2345.

//(9:00) 

// in every project we have to install express .
// because like nodemon express does create its own process so if you install globaly express you will still not use it like nodemon.
// so that is why we install express each and every project.

// here we could not do directly express.listen 
// because this listen property can not avialble in the express function , this avilable in the object  app that this function return so that we app.listen 

// app.listen(2345) tells the operation system that i want to register process on the
// port 2345 , and the operating system will make that port avilable for this application ,
// so now node now will controling 2345 port of your operating system. 

// dependences :- you node or express need to some third prty packages to run or third party module to runs so those third party module can either be dependence or devDependencies.
// dependence means they will be be install in all of the invoriment and but devDependencies only be install in local invoriment.


              ////////// REST API in Express //////////////

const express = require("express") ; 

const app1 = express() ;   // run the express function and got this app

 // REST API 
 // get => to get items from the server 
 // port => to post items to server 
 // put => remove previous items and place new item 
 // patch => make changes in avilable item
 // delete => delete item from server.

  app.get("/" , (req,res,)=>{           // app.method name  , "/" is called home route , app.get takes two parameter one is route and another is call back function
         return res.send({name : "google.com"})   // what ever response getting from the server we send massage from response.
  })    
              
app.get("/users" , (req,res)=>{           // here route is change like /users is route
    return res.send({name : "Users"})
})                       // app.get is synchronous funstion if it is asynchronous function then wwe apply asyc and await 

app1.listen(2345 , ()=>{
    console.log("Listining Port 2345")
})

// NOte :- the only mission of life of express is finding (method + route)
// method is get and route is "/" and "users" ;
// when ever express find (method + route) it will go inside the call back function and run the code inside callback function have.


         ////////////////// middleware //////////////

// we have client and server and when we send request from to server , 
// then request reachec to server inside server we have node ,
// so request reaches to node but if we want to change any thing in request before it reachecs to node ,
// so in that case we are use middleware. and after this response send you can also use middleware. and then response is finally send to the client.

// the same rquest object is flowing through middleware to the route handler(app.get) and the
// response object is also the same . means there is no any change in response object and request object.

// if want to pass some data from the middleware to the route handler just added to 
//the request object. because this same request object is coming to the app.get

    const express = require("express"); 
    const app2 = express() 
    
    app.use(logger)

    app2.get("/" , (req, res)=>{
        console.log("welocme only");
   }); 
   
    app2.get("/users" ,logger, (req, res)=>{   
         console.log("users welcome");
    })

     function logger(req,res,next){        // req and res is same, it flows through middleware and route handler.
                                         // here next is use for telling express is the job inside middleware is over. express does know itself that job of middleware is over.
          console.log("one") ;          // logger is no longer normal function when we put it req,res,next it converted in middleware.
          console.log("two") ;
            next()               // here the job of middleware is over but if i run the server its not shows anything in console.
    }                            // we want to register this logger from start this application , in above we add a code app.use(logger) , so the logger is regester
                                  // when code come onside thsi function after reacing the app.use(logger) it get exit at next() and start from next line of app.next(logger) and find (method + route) ; 

     app2.get("/users2" ,logger, (req, res)=>{   // when ever we want to run middleware in spcific route then we can put it between the route and callback. 
         console.log("users welcome");
     })

    app2.listen(2345 , ()=>{
        console.log("listining to port 2345")
    })



  ////////////// now how we can pass some data to the middleware /////////////


  const express = require("express"); 
  const app3 = express()  
  
//   app3.use(logger)     // here logger is run by the express we can not run it. no nedd of this  when we pass data from logger. because  logger will run only when we paas the data and the function call externaly.

 app3.get("/" , logger(data), (req, res)=>{       // here we will run the logger function and pass the data. here logger is simple function which take data but return a middleware . middleware run depends on logger function , middleware runs only when logger function call and logger is noramal function only but it take data as parameter.
      console.log("welocme only");
 }); 


    function logger(data){        // wraping function wich will take data and this function return a function and that is logger middleware which express will run.
        return  function(req,res,next){   // when we pass data from middleware then first wrap it by a function and paas the data and that function will run buy our self but the return function is run by express.
            console.log("one") ;        
            console.log("two") ;
            next()               
     }       
    }
                     


app3.listen(2345 , ()=>{
    console.log("listining to port 2345")
})



