const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;
app.use(express.json());
app.use(express.static("frontend"));

var users=[
  {
    "id" : 1,
    "name" : "Varun",
    "gender" : "Male",
    "image" : "Varun.jpeg"
  },
  {
    "id" : 2,
    "name" : "Jane Doe",
    "gender" : "Female",
    "image" : "jane.png"
  },
  {
    "id" : 3,
    "name" : "John Doe",
    "gender" : "Male",
    "image" : "john.png"
  }
]
var nextId = 4;


function findIndex(id)
{
  for(var i=0; i<users.length; i++)
  {
    if(users[i].id===id)
    {
      return i;
    }
  }
  return -1;
}


app.get("/api/users", function(req, res) {
  return res.status(200).json(users)
})


app.get("/api/users/:id", function(req, res) {
  var id = Number(req.params.id);
  var index = findIndex(id);
  if(index === -1)
  {
    return res.status(404).json({"error" : "User not found with id:" + id});
  }
  return res.status(200).json(users[index]);
})

app.post("/api/users", function(req, res) {
  if(!req.body.name || !req.body.gender || !req.body.image)
  {
    return res.status(400).json({"error" : "Name, Gender, and Image are mandatory fields"});
  }
  var newUser = {
    "id" : nextId++,
    "name" : req.body.name,
    "gender" : req.body.gender,
    "image" : req.body.image
  };
  users.push(newUser);
  return res.status(201).json(newUser);
});


app.listen(PORT, function() {
  console.log("Server is running on : http://localhost:" +PORT);
});