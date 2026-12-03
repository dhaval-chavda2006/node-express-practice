// /*
//  * rest api
//  *
//  * GET /users   ---> get all users [in html document] -DONE
//  * GET /users/1  --> get user with ID 1         - DONE
//  * GET /users/2  upto 5                         - DONE
//  *
//  * dynamic path parameters
//  * where we define with ':id' -> ':' represent postfix it will be dynamic
//  * ---------------------------------------------------------------------------
//  *
//  * WE NEED POSTMAN TO TEST OUR API'S
//  *
//  * POST /users    --> CREATE NEW USER
//  *
//  * PATCH /users/1  --> edit the user with ID 1
//  *
//  * DELETE /users/2  --> delete user with ID 2
//  */
//  for mongoose we need to make userSchema where we define key:value pair
//  and then create model  

const express = require("express");
const http = require("http");
const users = require("./MOCK_DATA.json");
const fs = require("fs");

const {connectmongoDB} = require('./connection');
const {logReqRes} = require('./middlewares/middleware')
const userRouter = require("./routes/user");

const app = express();


connectmongoDB('mongodb://127.0.0.1:27017/first-db');




// middleware

app.use(express.json());

app.use(express.urlencoded({ extended: false }));

app.use(logReqRes("log.txt"));

app.use("/users",userRouter);


const MyServer = http.createServer(app);

MyServer.listen(8000, () => {
  console.log("server started!!");
});
