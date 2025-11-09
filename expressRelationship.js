// building a block system//

const express = require("express"); 
const mongoose = require("mongoose");  

const connect = ()=>{
    return mongoose.connect("mongodb://127.0.0.1:27017/web13") // url of mongodb localhost .
}               // here mongoose connect the data base web13

//  1-schema //
const userSchema = new mongoose.Schema({
    first_name : {type : String , required :true},
    last_name : {type : String , required :false},
    email : {type : String , required :true}, 
    gender : {type : String , required :false, default : male}, 
    age : {type : Number , required : true}, 
},{
    versionKey : false ,           
    timestamps : true , 
 })

 // 1-model //
const User = mongoose.model("user" ,userSchema )

// 2 schema //
const tagSchecma =  new mongoose.Schema(
    {
        name : {type : String , required : true}, 
    } , 
   
    {
       versionKey : false , 
       timestamps : true , 
    }
)
// 2 model //
const Tag = mongoose.model("tag" ,tagSchecma )

// post Schema // and relationsip inside the post.
// post have two relationship one is with the users, user have many post but the post can writen by only one user. we have one to may relationship.
// user is parent and independent because for creating user we do not need a post , post is child and dependent because before creating post we need to know who created the post.
// second realtion is post and tags , and post and tags have many to many relation.
const postSchema = new mongoose.Schema(
{
    title : {type : String , required : true},
    content : {type : String , required : true},
      // child will have the foregn key of parent.
      // post is a child than post will have the foregn key of the user
      user_id : { 
        type :mongoose.Schema.Types.ObjectId,
        ref : "user" , 
        required : true
    }, 
     // post and tag relation  
     // and these are many to many realtion so either post id inside the tag or tag in inside the post 
     // tag id sholud be in the post.  because one post have may be 4 or 5 tags but if we put post id inside the tag than one tag associated with million of post. so that array would become intery of millions of item. that is very difficult of manage. 
     
     tag_ids : [{ type : mongoose.Types.Schema.Object, ref : "tag" , required : true} ,]

},
{
    versionKey : false , 
    timestamps : true , 
 }
)
const Post = mongoose.model("post",postSchema) ; 

// comment schema // 

// realtionship between post and comment is one to many .
// one post have many comment.
// but one comment belong to only one post.
// now when we are doing one to many than we need to know what is the parent and want is child.
// post is the parent and comment is the child. 
// becuase is independent post is not depend on comment but comment is depend on post so comment is child.
// our rules said that always put foregen keys inside the child and it will refer to the parent. 

const commentSchema = new mongoose.Schema({ 
    reply : {type : String , required : true }, 
    post_id :{               // adding foregn key
        type : mongoose.Schema.Types.ObjectId ,  // the type of post_id is ObjectId which is of the post collection.
        ref : "post" ,             // Post mongoose.model first argument always matches exactly to "post".
        required : true} ,  // because always needs to be post id so required is true always. 
}, {
    versionKey : false , 
    timestamps : true , 
 }
)
const Comment = mongoose.model("comment" , commentSchema) ;

const app = express() ; 

app.use(express.json()) ;  // express does not capable to understand json formate so we use middleware to express know json data.
                            // this is decode req.body into javascript object.
///////// REST API CRUD for user ////////

// post/users => create a user
// get/users => get all users 
// get/users/:id => get a single user 
// patch/users/:id => update a single user
// delete/users/:id => delete a single user


app.get("/users", async (req,res)=>{  // whenever we do anything in mongodb it is always a promise.
    const users = await User.find().lean().exec()

    return res.send(users); 
})

app.post("/users" , async (req,res)=>{
    try{
        const user = await User.create(req.body);  // this is created the user    // User.create(req.body) means only allowing fields that are there in the schema.
                // this create function is given to us by mongoose and we are the passing what ever the use send. user send json data and app.use(express()) convert it js object
                 // here req.body is whatever we pass from postman so what mongoose do whatever fields we are difine in schema , mongoose will create a user object with those filed.               
         return res.status(201).send(user) ;   // and that user will comes into the const user and that user we are returning with the status code 201.        
    }catch(err){                  // mongoose ignore the fields that are not present in the schema , like if we pass middle_name through post man it will not added in data base. it will rejected by mongoose.
        return res.status(500).send(err.message) 
    }
})

app.get("/users/:id" , async (req,res)=>{
    try{
        const user = await User.create(req.params.id).lean().exac() ; 
          return res.status(200).send(user);
    } catch(err){
           return res.status(err.message);
    }
})

app.patch("users/:id" , async(req,res)=>{
    try{
        const user = await User.findByIdAndUpdate(req.params.id , req.body , {new : true}).lean().exec();  // first argument is find the id and second argument is what you wabt to update , and the third argument is when you update the document then after update fetch the updated document and show the updated document.
           return res.status(201).send(user);
    }catch(err){
            return res.status(500).send(err.message);
    }
})  

app.delete("users/:id" , async(req,res)=>{
    try{
        const user = await User.findByIdAndDelete(req.params.id).lean().exec() ;  
           return res.status(200).send(user);
    }catch(err){
            return res.status(500).send(err.message) ;
    }
})

/////////=-------------------------------////////////

// TAG crud //

app.post("/tags" ,async(req,res)=>{
    try{
      const tag = await Tag.create(req.body) ; 
         return res.status(200).send(tag);
       } catch(err){
        return res.status(500).send(err.message);
       }
})

app.get("/tags" ,async(req,res)=>{
    try{
      const tags = await Tag.find().lean().exec() ; 
         return res.status(200).send(tags);
       } catch(err){
        return res.status(500).send(err.message);
       }
})

app.get("/tags/:id" ,async(req,res)=>{
    try{
      const tag = await Tag.findById(req.params.id).lean().exec() ; 
         return res.status(200).send(tag);
       } catch(err){
        return res.status(500).send(err.message);
       }
})

app.patch("/tags/:id" ,async(req,res)=>{
    try{
      const tag = await Tag.findByIdAndUpdate(req.params.id , req.body , {new : true}).lean().exec() ; 
         return res.status(200).send(tag);
       } catch(err){
        return res.status(500).send(err.message);
       }
})

app.delete("/tags/:id" ,async(req,res)=>{
    try{
      const tag = await Tag.findByIdAndDelete(req.params.id).lean().exec() ; 
         return res.status(200).send(tag);
       } catch(err){
        return res.status(500).send(err.message);
       }
})

/////////=--------------Post CRUD-----------------////////////
 
 app.post("/posts" , async(req,res)=>{
    try{
        const post = await Post.create(req.body);
         return res.status(200).send(post);
    }catch(err){
          return res.status(500).send(err.message);
    }
 })

 app.get("/posts" , async (req,res)=>{
    try{
        const posts = await Post.find().populate({path : "user_id" , select:{email : 1}}).populate("tag_ids").lean().exec() ; 
          return res.status(200).send(posts) ; 
    }catch(err){
        return res.status(500).send(err.message) ; 
    }
 })


 app.get("/posts/:id" , async (req,res)=>{
    try{
        const post = await Post.findById(req.params.id , req.body, {new : true}).lean().exec() ; 
          return res.status(200).send(post) ; 
    }catch(err){
        return res.status(500).send(err.message) ; 
    }
 })

 app.patch("posts/:id" , async (req,res)=>{
    try{
        const post = await Post.findByIdAndUpfate(req.params.id , req.body,{new:true}).lean().exec() ; 
          return res.status(200).send(post) ; 
    }catch(err){
        return res.status(500).send(err.message) ; 
    }
 })


 app.delete("/posts/:id" , async (req,res)=>{
    try{
        const post = await Post.findByIdAndDelete(req.params.id).lean().exec() ; 
          return res.status(200).send(post) ; 
    }catch(err){
        return res.status(500).send(err.message) ; 
    }
 })


/////////=--------------Comment CRUD-----------------////////////
 
app.post("comments" , async(req,res)=>{
    try{
        const comment = await Comment.create(req.body);
         return res.status(200).send(comment);
    }catch(err){
          return res.status(500).send(err.message);
    }
 })

 app.get("comments" , async (req,res)=>{
    try{
        const comments = await Comment.find().populate({path : "post_id" , select:{title : 1}}).lean().exec() ; 
          return res.status(200).send(comments) ; 
    }catch(err){
        return res.status(500).send(err.message) ; 
    }
 })


 app.get("comments/:id" , async (req,res)=>{
    try{
        const comment = await Comment.findById(req.params.id , req.body, {new : true}).lean().exec() ; 
          return res.status(200).send(comment) ; 
    }catch(err){
        return res.status(500).send(err.message) ; 
    }
 })

 app.patch("comments/:id" , async (req,res)=>{
    try{
        const comment = await Comment.findByIdAndUpfate(req.params.id , req.body,{new:true}).lean().exec() ; 
          return res.status(200).send(comment) ; 
    }catch(err){
        return res.status(500).send(err.message) ; 
    }
 })

 app.delete("comments/:id" , async (req,res)=>{
    try{
        const comment = await Comment.findByIdAndDelete(req.params.id).lean().exec() ; 
          return res.status(200).send(comment) ; 
    }catch(err){
        return res.status(500).send(err.message) ; 
    }
 })




app.listen(2345, async()=>{
    await connect () ;            // here connect is a promise so we appply async and await.
    console.log("listning port 2345")
})