 
 const express = require('express')
 const app = express()
 const path = require('path')
 const redditData = require('./data.json')


 
//setting the paths and implementing ejs

 app.set('view engine','ejs');

 app.set('views', path.join(__dirname,'/views'))

 app.use(express.static('public'))




 //get requests routing

 app.get('/', (req,res) => {
      var title = "Home"
      res.render('home.ejs',{title})
 })

 app.get('/r/:subreddit', (req,res) => {
   const {subreddit} = req.params
   const data = redditData[subreddit]
   var title = subreddit
   if (data){
      res.render('subReddit.ejs', {...data, title})
   }
   else{
      res.render('notfound.ejs', {subreddit, title})
   }
 })
 

//running server
app.listen(3000, ()=>{
    console.log("running server at port 3000")
})
