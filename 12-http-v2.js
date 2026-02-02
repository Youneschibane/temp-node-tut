const http =require('http');
const server =http.createServer((req,res)=>{
if (req.url==='/'){
res.write('This is the homepage');
res.end();
}
else if(req.url==='/about'){
res.write('This is the about page');
res.end();  
}
res.end(`
  <a href="/">Go back to homepage</a>
  `);


});

server.listen(5000);