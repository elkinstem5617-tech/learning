import { request } from "./request.js"

const resultRequest = function (statusFromSite, dataFromSite) {
    if (statusFromSite === null) {
        console.log("Сервер не ответил")
    } else {
        console.log(statusFromSite, dataFromSite)
    }
};

const newPost = { title: "test", body: "hello", userId: 1 };

const [status, data] = await request("http://localhost:3000/", "users", "POST", newPost)


resultRequest(status, data);

// const [status1, data1] = await request("http://localhost:3000/","users/2", "PUT", {name : "makson", id: 999} );

// resultRequest(status1, data1);

// const [status, data] = await request("http://localhost:3000/","users/1", "DELETE", );

// resultRequest(status, data);

