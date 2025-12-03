const express = require('express')
const app = express()
const cors = require('cors')
const port = 3000

app.use(express.json());


app.use(cors());

app.get('/', (req, res) => {
  res.send('Server is coming soon!')
})

const users= [
  { id: 1, name:'sabana', email:'sabana@gamil.com'},
  { id: 2, name:'sabnoor', email:'sabanoor@gamil.com'},
  { id: 3, name:'sabila', email:'sabila@gamil.com'}
]


app.get('/users', (req, res) => {
  res.send(users);
})  

app.post('/users', (req, res) => {
  console.log('user post method');
  console.log(req.body);
  const newUser = req.body;
  // newUser.id = users.length+1 ;
  console.log(newUser,'newUser')
 

  // res.json({
  //   'done':true
  // })

  // res.send(newUser)
  newUser.id =users.length +1 ;
  users.push(newUser);
  res.send(newUser);
})   

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
