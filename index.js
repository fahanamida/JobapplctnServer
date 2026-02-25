//importing json-server package 
const jsonServer=require('json-server')

//creates a server instance
const serverApp=jsonServer.create()

//creates routes/api endpoints for resources in server
const router=jsonServer.router('db.json')

//creating json-server default middleware
const middleware=jsonServer.defaults()

//defining PORT number for server to run
const PORT=3000 || process.emv.PORT

//configuring middileware and routes to server
serverApp.use(middleware)
serverApp.use(router)

serverApp.listen(PORT,(err)=>{
    console.log("Server running At: ",PORT)
    console.log(err)
})