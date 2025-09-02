const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
    if (req.url === "/products") {

        fs.readFile("products.json", "utf-8", (err, data) => {
            if (err) {
                res.end("Error Occured");
            } else {
        
                const productsDB = JSON.parse(data);

                res.write( { "Content-Type": "application/json" });
                res.end(JSON.stringify(productsDB));
            }
        });
    } else if (req.url.startsWith("/products/")) {
     
        const index = parseInt(req.url.split("/")[2]);

        fs.readFile("products.json", "utf-8", (err, data) => {
            if (err) {
                res.end("Error Occured");
            } else {
                const productsDB = JSON.parse(data);

                if (index >= 0 && index < productsDB.length) {
                    res.write( { "Content-Type": "application/json" });
                    res.end(JSON.stringify(productsDB[index]));
                } else {
                    res.end("Product not found");
                }
            }
        });
    } 
});

server.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});
