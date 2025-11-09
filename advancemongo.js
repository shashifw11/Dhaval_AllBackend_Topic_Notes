// here we can use mongoDB compas for importing 

// open mongoDB campus 

// first mongoDB run type mongo in terminal

// you can get  MongoDB shell version v5.0.5
// connecting to: mongodb://127.0.0.1:27017/
// MongoDB server version: 5.0.5

// db.drop() => first if you are in any database then drop it like  

// show database  or show dbs => and now you see your all data base in you collection

// in mongoDB compas you have new connection here you have to paste the connection mongodb://127.0.0.1:27017/

// mongodb://127.0.0.1:27017/ this url the way to you connect to your mongoDB

// when you click connect it will show your data base that you create in mongoDB

// if you want to create new data base then click on create database . here you can write database name and collection name.
// in previous we create database from db.users() but here we can create it from mongodb campus.

// after creating database and collection go to collection there you get option of import.
// click on import and import the json data here from your pc where you have the data 

// now after importing data you can check it from terminal to type use web15  and the db.users.count()  , so it shows you your data base count.

// now you want to drop any data base then type db web15 and than db.dropDatabase() ; 

// Now if you want to exit from mongo then type exit and enter

//////////////// import data from terminal in your mongoDB database ///////////

// mongoimport --help => it shows you all comand which is use in mongo db for importing data base.

// 'mongoimport --db web13 --drop --collection users --jsonArray' <~Desktop/users.json 

// --db web13         => which database the imort will go to.
// --drop             => it is use for drop existing data base.
// --collection users => this collection in whcih data will goes 
// --jsonArray        => we will tell mongodb waht ever we import it will json array
// <~Desktop/users    => this the the patch of data from where we are going to import our data.


// but we recomended that you will use mongodb campas always it will easy to import data.

// when ever you are not spacified ant host then web13 will create in you localhost.

// if you want to know your current database then type "db" in terminal


        ///////////// comparigon operators /////////////////////
// equal//
 db.users.find({"first_name" : "shashi"}).pretty() // => this will give us the data which matches {"first_name" : "shashi"} condition.
 db.users.find({first_name:{$eq : "shashi"}}) //=> this is another way to find equal. or it will give you first_name equal to shashi. 

//Notequal//
 db.users.find({first_name:{$ne : "shashi"}}) // => it will give you first_name not equal to shashi.
 db.users.findOne({first_name:{$ne : "shashi"}}) // => it will give you only one data wich matches the condition
 
// type "it" to get more data
// campas is only for importing data and watching data. apart from that you will do from command line only.

// greater than //
db.users.find({age:{$gt : 90}})  //=> it will give you all the ages which is greater than 90
db.users.findOne({age:{$gt : 90}})  //=> it will give you only one first age which is greater than 90
db.users.find({age:{$gte : 90}})  //=> it will give you all the ages which is greater than equal to 90


// less than //
db.users.find({age:{$lt : 90}})  //=> it will give you all the ages which is less than 90
db.users.findOne({age:{$lt : 90}})  //=> it will give you only one first age which is less than 90
db.users.find({age:{$lte : 90}})  //=> it will give you all the ages which is less than equal to 90


/// select data //////

// Note 1 => true and 0 => false 
db.users.find({age:{$eq : 90}} , {first_name : 1 , age : 1 , _id : 0}) 
// => it will give you age is equal to 90 but also it will only give you first_name and age in that document only and not give you id of that document.
// the first object find normal query that we write 
// second object is for what ever data we get from first object or query or condition in that data we want only first_name and age and we do not want age.

//  and //
db.users.find({$and : [{gender : male},{age : {$gt : 67}}]})
// here array taken array of condition and that condition have "and" operator between them. means both condition must be fullfield.
// what ever data we get its gender is male and age must be greater than 67 .

db.users.find({gender : male,age : {$gt : 67}}) //=> another way of doing and , it will also give same result


// or //
db.users.find({$or : [{gender : male},{age : {$gt : 67}}]}) 
// here either one condition is true  or both are true than data gives us.


// not //
db.users.find({age : {$not : {$gt : 18}}}) 
//=> it will gives find the users which age is not greater than 18
// basicaly it gives us users age is less than 18

// nor //
db.users.find({$nor : [{age : {$gt : 100}},{first_name : "dhaval"}]})
// above two condition age greater than 100 and first_name is dhaval
// so if either of one condition failed or both is failed than statement will fail  
// means if any document has {age : {$gt : 100}} or {first_name : "dhaval"} or both than it will not shows .
// those documents shows only which have not  {age : {$gt : 100}} and {first_name : "dhaval"}

// in //
db.users.find({age : {$in : [16,26,56]}})
// it will give you only document which have eithe age is 16 or 26 or 56


// Exist // 
db.users.find({age : {$exists : true , $in : [17,25,62]}})
// first check that filed exist and you will check the condition.
// here if age field exist than check its age is either 17,25,62 
// exist is just if filed exist than it will check the other condition.

db.users.find({full_name : {$exists : 1}}) ; 


// limit // 
db.users.find().limit(10) 
// it will give you first 10 record of find . 

// skip //
db.users.find().skip(5).limit(10) 
// it will skip first 5 record and give you next 10 recored.


// sorting ///////
db.users.find().sort({first_name : 1}) 
// here first_name sort in ascending order. 
//  1 means ascending order and -1 descending order.
db.users.find().sort({first_name : -1}) 
// here first_name sort in decending order order. 

db.users.find({age:{$in:[50,51]}}).sort({age:1})
// here it will give all age which have 50 and 51 age and then sort it in ascending order.
db.users.find({age:{$in:[50,51]}}).sort({age:1 , first_name : 1})
// here age is primery sort and first_name is secondry sort 
// if there is more than document have age is 50 than it will sorted by first_name.
// so the secondry sort apply only when primery sort fails. 
































