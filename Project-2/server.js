import http from "http"
import os from "os"

const server = http.createServer((req1,res)=>{
    const url = req1.url;
    const method=req1.method;
    if(url=='/' && method=='GET'){
        res.write("Home Page");
    }
    else if(url=='/about' && method=='GET'){
        res.write("About Page");
    }
    else if(url=='/contact' && method=='GET'){
        res.write("Contact Page");
    }
    else if(url=='/system' && method=='GET'){
        const sysData={
            OperatingSystem: os.platform(),
            Architecture: os.arch(),
            CPU: os.cpus().length,
            TotalMemory: (os.totalmem()/1024**3).toFixed(2)+" GB",
            FreeMemory: (os.freemem()/1024**3).toFixed(2)+" GB"
        }
        res.setHeader("Content-Type","application/json");
        res.end(JSON.stringify(sysData))
    }
    else if(url=='/createuser' && method=='POST'){
        res.write("User Created");
    }
    else if(url.startsWith('/users/') && method=='GET'){
        res.write(`User Details `);
    }
    else if(url.startsWith('/users/') && method=='PUT'){
        res.write(`User Updated `);
    }
    else if(url.startsWith('/users/') && method=='DELETE'){
        res.write(`User Deleted `);
    }
    else{
        res.write("4040 : Page Not Found");
    }
    res.end()

})

const port = 3000;
server.listen(port,()=>{
    console.log(`Server is running on port ${port}`);
});
