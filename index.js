const express = require (`express`);
const app = express();

//blOg pOsts
let posts = ;
let idCounter = 1;
  
 //CREATE a blOg pOst

 app.post(`/posts`,(req,res)=>{
  const{title,content}= req.body;

  const newPost ={
    id:idCounter++,
    title,
    content
  };
  
  posts.push(newPost);
  res.status(201).json(newPost);
 });

 //READ all blOg pOst
 
 app.get(`/posts`,(req,res)=>{
  res.json(posts);
 });

 //READ single blOg pOst
 
 app.get(`/posts/:id`,(req,res)=>{
  const post=posts.find(p=>p.id === parselnt(req.params.id));

  if(!post) {
    return res.status(404).json({message:`Post not found`});
  }
  res.json(post);
 });

 //UPDATE blOg pOst

 app.put(`/posts/:id`, (req,res)=>{
  const post= posts.find(p=>p.id === parselnt(req.params.id));

  if (!post) {
    return res.status(404).json({message:`Post not found`});
  }
  post.title = req.body.title ||post.title;
  post.content=req.body.content || post.content;

  res.json(post);
 });

 //DELETE blOg pOst

 app.delete(`/posts/:id`,(req,res)=>{
  posts=posts.filter(p => p.id !== parselnt(req.params.id));
  res.json({messgae:`Post deleted successfully`});
 });

 const PORT= 3000;
 app.listen(PORT,()=>{
  console.log(`Server running on port ${PORT}`);
 });

