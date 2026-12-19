require('dotenv').config()
const express = require('express');
const app = express();
const port = process.env.PORT;
const githubdata = {
  "login": "Devhumza14",
  "id": 181509933,
  "node_id": "U_kgDOCtGfLQ",
  "avatar_url": "https://avatars.githubusercontent.com/u/181509933?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Devhumza14",
  "html_url": "https://github.com/Devhumza14",
  "followers_url": "https://api.github.com/users/Devhumza14/followers",
  "following_url": "https://api.github.com/users/Devhumza14/following{/other_user}",
  "gists_url": "https://api.github.com/users/Devhumza14/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Devhumza14/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Devhumza14/subscriptions",
  "organizations_url": "https://api.github.com/users/Devhumza14/orgs",
  "repos_url": "https://api.github.com/users/Devhumza14/repos",
  "events_url": "https://api.github.com/users/Devhumza14/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Devhumza14/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 22,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2024-09-13T17:24:31Z",
  "updated_at": "2026-12-09T18:59:51Z"
}

app.get("/github",(req,res)=>{
  res.json(githubdata)
})




app.get('/', (req, res) => {
  res.send('Hello World!');
});

app.get("/humza",(req,res)=>{
    res.send("My name is Humza")

})

app.get("/login",(req,res)=>{
    res.send('<h1>Welcome to chai aur code</h1>')
})

app.get("/youtube",(req,res)=>{
    res.send("<h2>Chai aur Code</h2>") // learned Mongoose ddata modelling on 18 decemenber
})


app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`);
});

// learned how to connect backend and front end 