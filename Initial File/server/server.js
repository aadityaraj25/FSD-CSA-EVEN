import http from "http"

const server = http.createServer((req,res)=>{
    const url = req.url;
    if(url==='/'){
        res.write("Home Page")
    }
    else if(url==="/about"){
         res.write("About Page")
    }
    else if(url==="/contact"){
         res.write("Contact Page")
    }
    else if(url==="/profile"){
         res.write("Profile Page")
    }
    else{
        res.write("Page not Found");
    }
    res.end();
})

server.listen(4001,(req,res)=>{
    console.log(`server is running on 4001`)
});