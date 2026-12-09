import { request } from "./request.js"

const resultRequest = function (statusFromSite, dataFromSite) {
    if (statusFromSite === null) {
        console.log("Сервер не ответил")
    } else if (statusFromSite === 404){
        console.log(dataFromSite.error)
    } else {
        console.log(statusFromSite, dataFromSite)
    }
};

const newPost = {  name: "Michael", email: "test@example.com", };

//const [status, data] = await request("http://localhost:3000/", "users/2", "GET", )

//const [status, data] = await request("http://localhost:3000/", "users", "POST", newPost )

const [status, data] = await request("http://localhost:3000/","users/2", "PUT", {name : "m"} );

// const [status, data] = await request("http://localhost:3000/","users/11", "DELETE", );

resultRequest(status, data);

