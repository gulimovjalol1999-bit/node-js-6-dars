// const http = require("http");
// const { read_file, write_file } = require("./api/file-sytem");
// const { v4 } = require("uuid");
// const bcrypt = require("bcryptjs");
// const { title } = require("process");

// // const option = {"Content-Type": "application/json", "Access-Control-Allow-Origin": "*"}
// // const app = http.createServer((req, res) => {
// //   // register
// //   if (req.url === "/register" && req.method === "POST") {
// //     req.on("data", async (chunk) => {
// //       const { username, email, password } = JSON.parse(chunk);

// //       if (!username || !email || !password) {
// //         res.writeHead(400, option)
// //         return res.end(JSON.stringify({
// //           message: "Username, email, password are required"
// //         }))
// //       }

// //       const users = read_file("auth.json");

// //       const foundedEmail = users.find((item) => item.email === email)

// //       if (foundedEmail) {
// //         res.writeHead(400, option)
// //         return res.end(JSON.stringify({
// //           message: "User already exist!"
// //         }))
// //       }

// //       const foundedUsername = users.find((item) => item.email === email)

// //       if (foundedUsername) {
// //         res.writeHead(400, option)
// //         return res.end(JSON.stringify({
// //           message: "Username already exist!"
// //         }))
// //       }

// //       const hash = await bcrypt.hash(password, 12)

// //       users.push({
// //         id: v4(),
// //         username,
// //         email,
// //         password: hash
// //       });

// //       write_file("auth.json", users)

// //       res.writeHead(201, option)
// //       res.end(JSON.stringify({
// //         message: "Registered",
// //       }))
// //     });
// //   }

// //   // login
// //   if (req.url === "/login" && req.method === "POST") {
// //     req.on("data", async (chunk) => {
// //       const {email, password} = JSON.parse(chunk)

// // if (!email || !password) {
// //   res.writeHead(400, option)
// //   return res.end(JSON.stringify({
// //     message: "Email, password are required"
// //   }))
// // }

// // const users = read_file("auth.json")

// // const foundedUser = users.find((item) => item.email === email)

// // if (!foundedUser) {
// //   res.writeHead(401, option)
// //   return res.end(JSON.stringify({
// //     message: "User not found"
// //   }))
// // }

// //       const decode = await bcrypt.compare(password, foundedUser.password)

// //       if (decode) {
// //         res.writeHead(200, option)
// //         return res.end(JSON.stringify({
// //           message: "Success",
// //           token: btoa(Date.now() + foundedUser.email)
// //         }))
// //       }else{
// //         res.writeHead(401, option)
// //         return res.end(JSON.stringify({
// //           message: "Wrong password"
// //         }))
// //       }
// //     })
// //   }
// // });

// ///////////////////////////////----------Homework
// const option = {
//   "Content-Type": "application/json",
//   "Access-Control-Allow-Origin": "*",
// };

// const app = http.createServer((req, res) => {
//   const reqId = req.url.split("/").pop()
//   //Dorixona
//   if (req.url === "/get_pharmacy" && req.method === "GET") {
//     const pharmacy = read_file("pharmacy.json");

//     res.writeHead(200, option);
//     res.end(JSON.stringify(pharmacy));
//   }

//   //register
//   if (req.url === "/register" && req.method === "POST") {
//     req.on("data", async (chunk) => {
//       const { username, email, password } = JSON.parse(chunk);

//       if (!username || !email || !password) {
//         res.writeHead(401, option);
//         return res.end(
//           JSON.stringify({
//             message: "username, email, password are required",
//           }),
//         );
//       }

//       const users = read_file("pharmacy.json");

//       const foundedUsername = users.find((item) => item.username === username);

//       if (foundedUsername) {
//         res.writeHead(400, option);
//         return res.end(
//           JSON.stringify({
//             message: "User already exist!",
//           }),
//         );
//       }

//       const foundedEmail = users.find((item) => item.email === email);
//       if (foundedEmail) {
//         res.writeHead(400, option);
//         return res.end(
//           JSON.stringify({
//             message: "User already exist!",
//           }),
//         );
//       }

//       const hash = bcrypt.compare(password, 12);

//       users.push({
//         id: v4(),
//         username,
//         email,
//         password: hash,
//       });

//       write_file("pharmacy.json", users);

//       res.writeHead(201, option);
//       res.end(
//         JSON.stringify({
//           message: "Registered",
//         }),
//       );
//     });
//   }

//   //login
//   if (req.url === "/login" && req.method === "POST") {
//     req.on("data", async (chunk) => {
//       const { email, password } = JSON.parse(chunk);

//       if (!email || !password) {
//         res.writeHead(400, option);
//         return res.end(
//           JSON.stringify({
//             message: "Email, password are required",
//           }),
//         );
//       }

//       const users = read_file("pharmacy.json");

//       const foundedUser = users.find((item) => item.email === email);

//       if (!foundedUser) {
//         res.writeHead(401, option);
//         return res.end(
//           JSON.stringify({
//             message: "User not found",
//           }),
//         );
//       }

//       const decode = await bcrypt.compare(password, foundedUser.password);

//       if (decode) {
//         res.writeHead(200, option);
//         return res.end(
//           JSON.stringify({
//             message: "Success",
//             token: btoa(Date.now() + foundedUser.email),
//           }),
//         );
//       } else {
//         res.writeHead(401, option);
//         return res.end(
//           JSON.stringify({
//             message: "Wrong password",
//           }),
//         );
//       }
//     });
//   }

//   //Post
//   if (req.url === "/add_medicine" && req.method === "POST") {
//     req.on("data", (userData) => {
//       const data = JSON.parse(userData);
//       const { title, desc } = data;
//       const fileData = read_file("medicine.json");

//       fileData.push({
//         id: v4(),
//         title,
//         desc,
//       });

//       write_file("medicine.json", fileData);

//       res.writeHead(200, option);
//       res.end(
//         JSON.stringify({
//           message: "Created",
//         }),
//       );
//     });
//   }

//   // getOne
//   if (req.url === "/get_one_medicine" && req.method === "GET") {
//     const fileData = read_file("medicine.json")

//     const foundedMedince = fileData.find((item) => item.id === reqId)
    
//     if (!foundedMedince) {
//       res.writeHead(404, option)
//       return res.end(JSON.stringify({
//         message: "Medicine not found"
//       }))
//     }

//     res.writeHead(200, option)
//     res.end(JSON.stringify(foundedMedince))
//   }

//   // update
//   if (req.url === "/update_medicine/" + reqId && req.method === "PUT") {
//     req.on("data", (chunk) => {
//       const data = JSON.parse(chunk)

//       const fileData = read_file("medicine.json")

//       const foundedMedince = fileData.find((item) => item.id === reqId)

//       if (!foundedMedince) {
//         res.writeHead(404, option)
//         return res.end(JSON.stringify({
//           message: "medicine not found"
//         }))
//       }

//       fileData.forEach((item) => {
//         if(item.id === reqId) {
//           item.title === title ? title : item.title
//           item.desc === desc ? desc : item.desc
//         }
//       })

//       res.writeHead(200, option)
//       write_file("medicine.json", fileData)
//       res.end(JSON.stringify({
//         message: "Updated"
//       }))
//     })
//   }

//   // delete
//   if (req.url === "/delete_medicine" && req.method === "DELETE") {
//     const fileData = read_file("medicine.json")

//     const foundedMedince = fileData.find((item) => item.id === reqId)

//       if (!foundedMedince) {
//         res.writeHead(404, option)
//         return res.end(JSON.stringify({
//           message: "medicine not found"
//         }))
//       }

//       fileData.forEach((item, idx) => {
//         if(item.id === reqId) {
//           fileData.splice(idx, 1)
//         }
//       })

//       res.writeHead(200, option)
//       write_file("medicine.json", fileData)
//       res.end(JSON.stringify({
//         message: "Deleted"
//       }))
//   }
// });

// app.listen(3000, () => {
//   console.log("Server is running");
// });
