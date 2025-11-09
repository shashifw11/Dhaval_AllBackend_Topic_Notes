// javascript is frontend language and it is cannot used in backend because it is can not intract with the database and it can not manage file system.
// bryan dayial in 2009 , he make javascript as backend language so hi did like he took the chrom open source code called v8 code.
// and he make changes to that code.
// javascript has no compiler and compiler waht does is it reads your code and convert it in machine language.
// in your computer every thing is run by processor , processor does not know javascript.
// so javascript is first broken down in c , c++ and that code is broken down in machine language and then processor run this code.
// what chrome does is it took javascript code and convert it in c/c++/java code and send it to processor to run.
// so what bryan daiyal does is he took chrome and he make changes in c/c++/java code to intract database and manage file system and missing featurs of javascript to work in backend.
// that updated chrome that is chrome + custome code = node.js 
// chrome by default understannd java script code what you write.
// so thats why node.js is by default knows javascript syntax . and node.js is work in backend because this can handle databases and file stytem
// techinicaly node is not a language node is javascript run time, it means that it can understand and run javascript code.
// chrome and browser is also kind of a javascript run time.
// what is compiler :- so compiler is something that reads your js code and convert it into machine language and that machine code is runs by procsore.
// node is not a language its a javascript run time and your chrome and your browser is also javascript runtime.
// chrome is writen in c++ , and when c++ is run it produces machine language.
// chrome is writen in such a way that it can read javascript code and convert that javascript code into c++ and that c++ code is converted into machine language .
// java/c++/rust these three language is easily converted into mchine language.thses three language when they compile convert into machine language.
// Node is also convert code into c++ and then c++ convert into machine language and it goes in porceddor to run.
// javascript have not its native compiler so thats why Node,browser,chrome act as a compiler for javascript.
// Node runs on backend its not run your and my computer its run on server.
// parsing :- you code is taken and it is broken down into smaller pices and then compiler is understand what are you trying to write.
// rayan dyail is adding more source code to the chrome so that chrome handle somethings such that the browser sourse code does not handle.
// node is allowing us to use javascript on the server.


   ////////////////////////////////// Module //////////////////////////(27:00)

   // module is nothing but dividing your code into logical sections. because if you write whole code in one file its very large and very deficult to manage it.
   // concept of module introduc by node.
   // Node bought that conecpt of module where in you can logically saprate your code into diffrent file. and those file can called module.
   // when we are using module we are dividing code into saprate files.
   // Module classified into three diffrent type.
   // one is module that are given by Node and that is core module. these are coming with the installation of node.
   // second type of module are third party module , which the module are writen by some other people and that they have open source it and anybody can want to use  it.
   // third is 'user generated module' these are module that are writen by you in your application.
   
                    //  //////////// user generated module//////////////
   
    //  that is the module we have uses most to saprate the file.
    // we are created file like index.js and open that terminal so when we run that file in node like node index.js  , and because node is server language so what ever the output that is print in tirminal not in browser console.
    // we are not going to use browser all thing happen in terminal or postman.

    // index.js   file
       let name = "My name is Dhaval" ; 

       function printName(passedName){
         console.log(passedName);
       }
     
     printName(name) ; 

       function printName(){
         console.log(name);     // here we can also asscess name without passing name as arrgument in function because name is decleare globaly.
       }

   printName() ; 

   // in Node at a time you can run only one file.
       
   // Now we can saprate the code by using module.

  // myname.js

  let Name = "My name is Dhaval" ; 

  function printName(passedName){
    console.log(passedName);
  }
       
  module.exports = printName        // here entire function will exported from this file.

  // index.js 
    
  const myFunction = require("./myname")     // here we can inport myname file and decleare it in name of printName
                                            // if file is in same folder the we can use simple ./ and write file name , we do not need to write .js or json after file name in node 
       // here  printName is function so we call it 
   
       myFunction()        // here   myFunction is printName.  /////thats give you  "My name is Dhaval"

   //(1:03) // you can import any thing like variable , function, object or anything.

   ////////// more then one item import ////////////

    // myname.js
     
      let myName = "My name is Dhaval" ; 

       function one(){
           console.log(`one ${myName}`)
       }

       function two(){
        console.log(`two ${myName}`)
       }

       module.exports = {one , two} ;  // here we can import object of function

       //index.js 

       const myFunction = require("./myname") ; 

       myFunction.one() ;      /////thats give you  "My name is Dhaval"
       myFunction.two() ;      /////thats give you  "My name is Dhaval"
    
       // another way to so this

       // myname.js

       let myName1 = "My name is Dhaval" ; 

       module.exports.one = function one(){
           console.log(`one ${myName}`)
       }

       module.exports.two = function two(){
        console.log(`two ${myName}`)
       }

      //index.js
  
      const myFunction = require("./myname") ; 

      myFunction.one() ;  /////thats give you  "My name is Dhaval"
      myFunction.two() ;    /////thats give you  "My name is Dhaval"
 

      // module is also use to hide data ; 

       //index.js
  
       const myFunction = require("./myname") ; 

       myFunction.one() ;  /////thats give you  "My name is Dhaval"
       myFunction.two() ;    /////thats give you  "My name is Dhaval"
       
       console.log(myFunction.myName1)   // that is undefined why it is not imported

// data hiding is nothing but if you dont export something than it will not available from outside the module.
// Note if myName1 id not exporting than it will not available outside the file
//  it is eaisiar way to using Object.freez

      //////////////  diffrent way to importing ////////////

    //1)  
          module.exports.one = function(){
             console.log("myName");
          }
    //2) 
         module.exports = function(){
          console.log("myName");
         }
    //3)   
         module.exports = {one , two} ; 

  // 2 method is use when you have only one thing to export and 1 and 3 are the way you can export more than single thing.


// second recording 

// use modules which nodes gives us , in previous we use module which users created.

  const EventEmitter = require("events") ; 
  
  // we are going to import events modules that node gives us
  // EventEmitter is class that are returned by the events module , EventEmitter name may be anything that you want.
  // events module is basicaly a function and that function return something that value is stored in const EventEmitter .

  const eventEmitter = new EventEmitter() ; // and now we can create an object using EventEmitter

  // so like for one events three  things happening 
  // like you regigter on masai portal , that is event
  // 1) thing happen you got an welcome email
  // 2) you got an varification email . 
  // 3) admin also got an email that you registred in masai 

  // so basicaly we have an event and because of that event we have an certain set of activity that are happening.
  
  // so call that events and listners
  // events is rohan rigistred 
  // listiners are the three functions 1) welcome mail 2) varification mail 3) admin mail 
  // so one events have three listners.

  // what is class :- class is more eligent way or better way to writing prototype.

     ///////////// Event and Listners ///////////////////

     const EventEmitter = require("events") ;   // here event is module import from Node and that name of module is event.
     // first we are importing what ever export from events which is a class EventEmitter
     const eventEmitter1 = new EventEmitter() ; 
    // then iam creating an Object of that class

    function userRegistered(){
      eventEmitter1.emit("user Registred")   // here event now getting fired. // here we have triggred the event and the name of event we
                                      // put it here is "user Registred" or emit is same thing when i call out rohan
              // now i will write listreners for that event emit                          
      eventEmitter1.on("user Registred" , function(){  // what am i listning to user Registred. so that listrners for user Registred. 
        // this on creating one listrener and here event name should match exactly.
       // so when .emit event get triggred then .on listrener get also get triggred.
       // listiner take two parameter 1) name of the events , and second is the call back function , and this call back is actually runs.
       console.log("Send Verification Email");  // when listriner trigred than this function runs and 
      }) 
      eventEmitter1.on("user Registred" , function(){      // name is exactly match to emit event name "user Registred" 
        console.log("Send welcome Email");
      }) 
       eventEmitter1.on("user Registred" , function(){
            console.log("Send admin Email");
      })
  }
    
  userRegistered()    

  // that is same thin like in HTML event listren , .emit is similar to click event , like when you click the button then event will happen.
  // when your clicking some event is happen and for that event some dunction will call and that is here is .on that runc the function for send massage.
  // Note :- node runs the code from the first line to last line.

// Note :- Before emitting the event we must rigistred the listrener because node is runs line by line code and when emit event fired than it will not find any listrenr who have the event name same as .emit event name so we write .emit event in last of listrener code.

       function userRegistered(){
                                 
        eventEmitter1.on("user Registred" , function(){   
         console.log("Send Verification Email");  
        }) 
        eventEmitter1.on("user Registred" , function(){      
          console.log("Send welcome Email");
        }) 
         eventEmitter1.on("user Registred" , function(){
              console.log("Send admin Email");
        })

        eventEmitter1.emit("user Registred") // we  fired .emit event when all listrner are rigestred.
        
    }
      
    userRegistered()    ;
    
    
    // what happen , when code is come to line no.220  it see that is there event of name "user Registred" available in event object , 
    // if there is no name by the name of "user Registred" then it will create an event by the name of "user Registred" and inside it will registred this function(){console.log("send verification email")} ;
    // similarly it will registred other two function also.

    // events :{
    //   user Registred :[
    //      function (){
    //       console.log("Send welcome Email")
    //      },
    //      function (){
    //       console.log("Send Verification Email")
    //      },
    //      function (){
    //       console.log("Send admin Email")
    //      },
    //   ]
    // }

    // when you emit the events you just do 
    // events.user registred.map(func=>func())     it just map the user Registred array element , and here array element is registred function.

//(22:00) 

/////////////// if i want to send email with some data ///////////////
   
  const EventEmitter = requires("events") ; 

   const eventEmitter2 = new EventEmitter ; 
            
function userRegistered(){
                       
  const user = {name : "shashi"} ; 

  eventEmitter2.on("user Registred" , function(user){   
   console.log(`Send Verification Email ${user.name}`);  
  }) 
  eventEmitter2.on("user Registred" , function(user){      
    console.log(`Send welcome Email ${user.name}`);
  }) 
   eventEmitter2.on("user Registred" , function(user){
        console.log(`Send asmin Email ${user.name}`);
  })

  eventEmitter2.emit("user Registred" , user) // we  fired .emit event when all listrner are rigestred.
  
}

userRegistered()    ;


// npm i -g nodemon  install a package nodemon 
// nodemon index.js   its keep you server running. so now if you make any changes its automaticaly runs like live server of your node.

// .emit is ready study go  and .on is reccer start running after getting command by .emit



// what is module

// In Node.js Application, a Module can be considered as a block of code that
// provide a simple or complex functionality that can communicate with external
// application. Modules can be organized in a single file or a collection of
// multiple files/folders. Almost all programmers prefer modules because of 
// their reusability throughout the application and ability to reduce the complexity 
// of code into smaller pieces. 


// Types of Modules:  In Nodejs, there is 3 type of modules namely

// Core Modules
// Local Modules 
// Third-Party Modules 

  /// core module //
  
//   Core Modules Name	Description 
//   fs	To handle the file system.
//   http	To make Node.js act as an HTTP server
//   https	To make Node.js act as an HTTPS server.
//   os	It provides information about the operation system.
//   path	To handle file paths.
//   cluster	To split a single Node process into multiple processes.
//   dns	To do DNS lookups and name resolution functions.
//   tls	To implement TLS and SSL protocols.
//   querystring	To handle URL query strings.
//   url	To parse URL strings.
//   events	To handle events
//   timers	To execute a function after a given number of milliseconds.


  // What is node.js 

  // node.js is single threded 
  // non-blocking 
  // even-driven