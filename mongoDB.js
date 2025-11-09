// Docker :- docker is nothing but easy way of installing of your software . docker is nothing but like vertual docs
// vertual docs is nothing but like computer inside computer. and dockecr have lots of inbuilt software.
// so you just want run one command and you download software completely.
// docker is very easy way to keeping software in your computer.
// and also it is helping you manage your invoirement better.

// we are built a api but those api return dummy data , in real world you wont have asscess real data 
// database :- database is nothing but collection of all your data. in computer term we call it database.
// in sql data base :- there is four thing 
// 1) there is over all database .
// 2) under the data base we haev individual tables that is logical saprated data. 
// 3) inside each table we have row that is the actual data and column which tells us what that data belong to. 

// sql is relational data base and noSql is no relational database. but techinicaly sql is relational db
// in mongoDB we are use relational data base.

// lets take an idea into Nosql data base 

 // in sql somethin similar like database which have cover your intire organization or intire thing.

 // inside this data base where we have table in sql data base here we have collection .
 // in noSql we have collection of data like any data collection (letcure , assingment , etc) ; 
 // inside that collection at the place of row of sql here we have documents. here document are nothing but json data.
 // here inside the collection we have many documents which are nothing but collection of json objects .

 
    
    {  /// here this is one documnet      
        "name" = "shashi"    // here we have json data . field and value
        "age" = "26"         // another json data
    }
    
    // each and every document has its own field and value.
    // so like this we have many many collection and inside collection we have many many documnet and inside one document we have many many json data.
    // in place of column we have field and value concept here in noSql ; 
 
      //         sql                      noSql
      //       database                 database
      //       table                    collection
      //       row                      document      (json object)
      //       column                   field and value  (json data) ;

      // biggest diffrent between sql and nosql is 
      // sql has one column headers and id if need to know about any data informanton 
      //about column inside it so we need io know its column name but it is not stored 
      // in the row it is stored out side the row 

      // but in json object it a key value pair , so what its value refer its easly available in key name , but in sql that is not the case .

      // pros :- in nosql all of the data stored inside that document like column name and all, 
      // how ever in nosql column name not stored in row 

      // scaling :- i am having 2 gb hardrive and now its 2 gb hardDrive is get to over , and now i want add one more 2 gb hardrive , now there is problem in sql ,
      // now there is problem in sql and the problem is that lets say there is one table and the name of table present on top the table , but if i cary forward table into another hardDrive 
      // then taking the column name is very very tricky thing so there are two type of scaling .
      // 1) vertical scaling 2) horizontal scaling

      // vertical scalling :- so lets say we have 2 gb hardDrive and i would replace it with 20gb harddrive  so this is called vertical scalling
      // horizontal scalling :- i have 2 gb hard drive and now i want to add more 9 more 2 gb hard drive , so now it become 20 gb hard drive. 

      // so in vertical scaling in sql there is no any problem becausse all table inside one hard drive 
      // but if we go horizontal scaling there is a problem because it might be one table divide into two or more than two hardDrive , at that point of time column name create is very big problem.
      // so thats why horizontal scaling is very difficult taks in sql data base .

      // in nosql or mongoDB there is no any problem in horizontal scalling ,beacuse in nosql columan name present in each and every document.
      // because in nosql column name present in each and every document then  you wasting your lot of space inside you hardDrive.
      
      // in sql column name mention in your top of the table you are saving your data base space.
     // in sql every thing is properly store . so when we add somthing ion database , database store it properly and then store it, 
     // if you are doing lot of insertation than it first arrange things properly inside the table and than store it is might be sql database little slow.
     // in nosql there is no such proble because in nosql you are taking the data and store it as it inside the documnet.


     // for application those need lot of write operation which is lot of insertations so for that noSql data base is prefred.
     // for those applicatio write are less and read are more than that application sql database might prefred.

     // like slack , whats app , comments alot in these database so it prefred noSql data base .
     // amazone , flipkart :  one insertation and read more so that it prefred sql data base 

     // mongoDB campas is a tool which is design for to see data how ever in terminal also you see data .
     // in noSql or mongoDB is unstructure data base what ever you can store it mongoDB accept it. 
     // but as a developer you need to pass logicaly related things inside it 


            //////////////////// MONGODB //////////////////////////


       // type mongo  , then you will go inside mongo db data base , 
       // first it will give you the vwerson of the shell  v5.0.2
       // it also give you mongoDB server version   5.0.2
       // now if you want to connect to this mongoDB there is an url mongo://127.0.0.1:27017/
       // in normal website http is the protocol but in mongodb , 
       // "mongodb" is the protocol 
       //  127.0.0.1 is local host 
       //  27017 is the port

       // if you want to see database inside the mongodb :- show database or show dbs
       // admin,config,local database pre installed database in mongodb it comes from the installation of mongodb

       // create database :- use web13 
       // but if i type show dbs it will still not show because there is no data inside web13
       // so if want to go inside the web13 database and want to see collection inside it so type :- show collections   , but it will not show any thing because there is nothing inside it
       // if i want to create a collection then there are two ways to create a collection.
       //  create collection and inside it create documents :- db.users.insert({name : "shashi"}) 
       // here db is database , users is collection , {name : "shashi"} is document object
       // now if i write show colloctions it shows users 

      //  so what mongodb does is if i type db.users.insert({name : "shashi"}) then it will do is first
      //  find users in mongodb data base if there is not available users in database 
       // then it will create users database and then insert document ({name : "shashi"}) inside it 
    
        // same thins happen with the all database like web13 
        // when we type use web13 then first mongodb search it in db if not available there then it will create it 
   
       // if forget some syntax then type db.help() ; 

    // mongoDB does not have storage capacity it is dependent on that you have hardDrive avilable in your PC 

            /////////// HOW mongo DB works ////////////////

    // when we create a mongoDB it will not create one server it create group of server we call it cluster
    //  insise of cluster one of them will be the master 
    // when we create a collection then some document of collection  inside one cluster and another one is in diffrent cluster.
    // when we do a request then it comes to the master and master have idea where the data have and probably it will collect data from other cluster.
    
   // download mongoDB :- (1:09) 


         /////////////////// CRUD operation ///////////////

      // c => create  => post
      // r => read    => get
      // u => update  => put/patch
      // d => delete  => delete

      // db.users.help()   it will show you all comand inside the collection needed 
      
                                 // Create //
 
      // create one document
      // create document :- db.users.insert({first_name : "dhaval"}) ;

      // if you want to create multiple document at ones 
      // db.users.insertMany([{first_name : "aman"} , {first_name : "dhaval"} , {first_name : "shashi"}]) press enter

                                 // Read //

      // read is basically reading the document inside the collection 
       
      // db.users.find()  => it gives us all of the documents which is inside of users.
      // db.users.find().pretty() => it will give you all users documents in pretty manner
     
      // there is no option of feltering , it will give you intire data 

      ////////////////// but if you want any particular data ////////////////

      // db.users.find({name : "dhawal"}) => it will give you all documents that match the condition .
      // db.usersfindOne({first_name : "dhaval"}) => it will give you first item which will match the condition.
    
      //  if there is more than one first_name is dhaval then db.users.findOne() will give you the first item only.

      // each and every documrnt have an id and that id is generated by mongodb bason . and that id is uniquw for database.

                                     // update //

      // db.users.update({first_name : "dhaval"} , {last_name : "shashi"}) ;

      // so here this will update the first argument by second argument , 
      // and in whole document it will update only first document which match the condition {first_name "dhaval"} ; 

      // db.users.update({"first_name" : "shashi"} , {$set : {first_name : "prateek" , last_name: "shukla"}}) 

      // so here it will update first_name and add last_name with first_name what ever the data matches the condition first.
      // update and delete is districtive method because if you once update and delete the data then  you can not get its previous data at any how. so very careful to do these both operation.

      // db.users.updateMany({"first_name" : "dhaval"} , {$set : {last_name : "bhatt"}}) ; 

      // so here it will update all document which have "first_name" : "dhaval" and add "last_name" : "bhatt" ; 
      // here one mistake happen if you make changes it will update all the data whcih matches it so try to use id to update any document.


                               // delete //
   
      // db.users.remove({first_name : "yogesh"}) ; 

      // so it will remove all the yogesh which have first_name is yogesh. so very rishki to delete item with first_name ,
      
      // db.users.removeOne({first_name : "yogesh"}) ; 

      // so it will remove only one yogesh which matches the condition first in users collection.

      // db.users.remove({id : "i636u53164354sbj7"}) ; 

      // so that is the best wahy to delete the item by ID .

      // db.users.remove({first_name : "yogesh"},1) => it will remove only one yogesh document which will find first in collection.

      // db.users.update({"_id" : ObjectID("131i6564564156av6u512")},{$unset : {lastname : 1}})
      // so it is find that id in users and remove the last name.

       // db.users.deleteOne({"first_name" : "yogesh"}) ; 
       // so it just delete one document whcih mathches the condition in document.


         


 

      







    


















