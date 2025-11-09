// when i type in terminal npm init then package.json file added in folder 
// inside package.json file there is an script , so when we add name "server" : "nodemon index" 
// after adding name when we go to terminal and type npm run server then our programe will run insted of node "file name" type in server.

// it is just similar to javascript eventLoop but have few thing add on it in node eventLoop ; 

// eventLoop in node is not just built by node , it is third party library and the name of this library is libuv.

// Note :- Dbuger is not more useful for Asynchronous programe , dbuger is more useful to synchronous thing.

  ////////////// what happen when programe is Asynchronous //// (44:00)

// Node there is few code is Asynchronous so Node is not wait for that code to run it excute the further code .
// so how Node is handle Asynchronous behaviour of code.

                  ///////// Event Loop//////////

  // timer :- setInterval or setTimeout 
  // pending call back :- those call back which is depend on the event fired like setInterval time completed then call back function excute.                  
  // idel , prepare :- it is something that internal to node.
  // poll :- once the synchronous items are over means call stack empty menas all synchronoues code get excuted then node will do a poll in diffrent queue.  
  // once a call stack is empty your node is do a poll  , if any thing is avilable in diffrent queue like call back queue , timer queue , task queue, micro queue.
  // this polling happen in particular order ,call back queue is in top menas first 
  // call back queue push it its all item in call stack but not in direct way first 
  // push it in ready queue and ready queue push iten in call stack.
  // even the time are ready but it will not push in ready queue till the call back items are not over.
  // poll :- once your synchronous task we are just checking is there any asynchronous task is pending which is ready to the excuted.
 
  // check :- it is setImmediate and it is just like when the polling happen the setImmediate is first thing that happen. 
  // that menas it is the first thing that is implemented in the timmer.

  // close call back :-  when your are closing something. like socket.destroy() ;
  
  // node keeps a track of whats need to be run and when it can be run. 


// once your callStack is empty your node will do a poll to check if any thing is avilable in diffrent queue or not, this polling is happen in particular order.
// the order is callback > timer > task > micro .
// so there is reday queue and what ever call back queue have they pushed it in reqdy queue and ready queue is pushed it in callstack.
// so the call back que item first finish then after timer queue item push it in call stack.

// polling is nothing it is just check Aschoronous pending task present or not if synchronous task is over.

// seImmediate is first thing that impliment when polling happen.

// if any programe is asynchronous then node is put it in queue but there are diffrent quiue like callback , timmer , setTimeout,check,and all that above queue is run in some order and  queue is created by poll .

 
// EventLoop :- when Node.js starts , it initializes the event loop , Processes the provided
// input script (or drops into the REPL , which is not coverd in this document) which may make async API 
// calls,schedule timers , or call process.nextTick() , then begins processing the event 
// loop.

//(1:04)

// index.js ()

         ////////////// create server in Node.js////////////

 // npm init -y   it install package.json and take all default value.
 // remove text-script and add "server" : "nodemon index"  from script in package.json.


  const http = require("http") ;   // now i want to do API and api is related to http we import http from node. and here http is module.

  const server = http.createServer((req,res)=>{     // we have http module because i need to create a server, which can listento request.  
        if(req.url == "/users"){    // ip + port is same just check the after ip+port if that is /users or not. // i am checking the url of the request.
          res.write("Welcome");          //  if condition is true come inside and send the massage "welcome"
          res.end();                 // and then afetr end the response
        }
  })
  
  server.listen(8000,()=>{             // i need to tell what port node going to listin.
     console.log("Listining port 8000") ; 
  })                     // this code is write for the server is run on which port and above we crate server.

// in terminal type :- npm run server     =>  Listining port 8000


        ///////////// what are request and response ////////////

  // our pc is like client and server is some where ilse where data is store.
  // from our pc users create request and that request will taken by server 
  // after reciving request server give us response .


  // request is sending by using URL , (Uniform Resource Locator)                   && API - Application Program Interface
  // and we have the method of request like get, post,delete,put,patch, 
  // we have status of code. like 500 ,200 , 202 ,404
  // headres and that contain some aditional information about request.

    ///////// // client server architcture////////////

  //  when ever our browser (client)send a request then pipe is open between client and server and this 
  // pipe is called connection and this connection is not close until and unless
  // response recive. this is how request and response work between client and server.

  // the server first have web server , some of very comman we server called ngenix and appache.
  // what happen is when your request comes in server it will comes in web server and web server 
  // will check the request and then it need to send the request to node and response 
  // from the node send to web server and that response is send to the client .

  // why we not keep the pipe open :- because this web server have the connection limite.
  // they have only 1024 connection open at a time . if you try to open any more connect . your request might fail. 
  //  basicaly there is a time periode , your connection is wait for the 5 sec or 10 sec after which your request will get cancled.
  //  if you dont  disconnect the connection and its pool(1024) is over then either your website is slow or site is down.
  

     //  PORT /////////////

     // your computer have 0 to 66235 port 
     // and 0 to 1024 port is reserved by our computer iteself and that you can give port to your node.
     // after that we call our node to try to get 8000 port from the operating system.
     //  if this port is available then operating system will take this port and give it to node.
     //  now node is listning on port 8000 . and give it response back to the client.
    

       ////////////// how to write API in node //////////////  

     const http = require("http") ; 

     const server1 = http.createServer((req,res)=>{
         if(req.url = "/users" && req.method == "GET"){    // here we chaeck method also
                   res.write("GET Welcome");        // url = ip + port  , ip is localhost or server addresh
                    res.end() ; 
         } else if(req.url == "/users" && req.method == "POST"){      // here we chaeck method also
             res.write("POST Welcome");
              res.end() ;          // it is like return for end response  ,  not run further code to find another response. 
         }
     })

     server.listen(8000,()=>{
      console.log("listening on port 8000");
     })

     
      // this is like fetch process first declear its method and port , and headers
      // the same things is happen by the help of node.js module 
      

