// const company = {
//   name: "TechNova",
//   founded: 2015,
//   isActive: true,

//   address: {
//     country: "India",
//     state: "Rajasthan",
//     city: "Jaipur",
//     coordinates: {
//       lat: 26.9124,
//       lng: 75.7873
//     }
//   },

//   departments: [
//     {
//       id: 1,
//       name: "Engineering",
//       budget: 1500000,
//       manager: {
//         name: "Amit Sharma",
//         experience: 12
//       },
//       employees: [
//         {
//           id: 101,
//           name: "Rahul",
//           age: 28,
//           salary: 90000,
//           skills: ["JavaScript", "React", "Node"],
//           projects: [
//             { title: "Inventory System", status: "completed", hours: 120 },
//             { title: "Mobile App", status: "ongoing", hours: 60 }
//           ]
//         },
//         {
//           id: 102,
//           name: "Priya",
//           age: 31,
//           salary: 110000,
//           skills: ["Java", "Spring", "SQL"],
//           projects: [
//             { title: "Billing System", status: "completed", hours: 200 }
//           ]
//         }
//       ]
//     },

//     {
//       id: 2,
//       name: "Marketing",
//       budget: 500000,
//       manager: {
//         name: "Neha Gupta",
//         experience: 9
//       },
//       employees: [
//         {
//           id: 201,
//           name: "Karan",
//           age: 26,
//           salary: 60000,
//           skills: ["SEO", "Content Writing"],
//           projects: [
//             { title: "Brand Campaign", status: "ongoing", hours: 40 }
//           ]
//         },
//         {
//           id: 202,
//           name: "Anjali",
//           age: 29,
//           salary: 65000,
//           skills: ["Social Media", "Analytics"],
//           projects: []
//         }
//       ]
//     }
//   ],

//   products: [
//     {
//       id: "P1",
//       name: "Inventory Pro",
//       price: 499,
//       categories: ["ERP", "Inventory"],
//       sales: [120, 150, 180, 200]
//     },
//     {
//       id: "P2",
//       name: "Sales Tracker",
//       price: 299,
//       categories: ["CRM"],
//       sales: [80, 95, 100, 130]
//     }
//   ],

//   investors: [
//     { name: "Raj Capital", investment: 2000000 },
//     { name: "Future Ventures", investment: 1500000 }
//   ]
// };


// // Q1 Print the company name, city, and founding year.
// //solution 
// const cName  = company?.name;
// const cCity = company?.address.city;
// const foundingyear = company?.founded;
// console.log(cName, "-", cCity, "-", foundingyear);
// console.log("*****************************************************");
// //Q2 Print all department names using a loop.
// //solution
// company.departments.map((dept) => console.log(dept.name));
// console.log("*****************************************************");

// //Q3 Create a new array containing all employee names from all departments.

// let newArr1=[];
// company?.departments.map((dept) => {
//     dept.employees.map((emp)=>{
//         newArr1.push(emp.name);
//     })
// });

// console.log( newArr1);

// console.log("*****************************************************");

// //Q4 Find employees whose salary > 80000.

// let newArr2=[];
// newArr2 = company?.departments.map((dept) => {
//     return dept.employees.filter((emp)=>{
//         return emp.salary > 80000
//     })
    
// });
// console.log( newArr2);
// console.log("*****************************************************");

// //Q5 Calculate the total salary expense of the company.
// const ans = company.departments.flatMap((dept) => dept.employees)
// .reduce((acc, emp) => acc+emp.salary, 0);
// console.log(ans);
// // Q6 
// const projects = company.departments.flatMap((dept) => dept.employees ).flatMap((emp) => emp.projects ).map((prj) => prj.title);
// console.log(projects);

// const sorted = company.departments.flatMap((dept) => dept.employees).sort((a,b) => b.salary-a.salary);
// sorted.forEach((item) => console.log(item.name, "-", item.salary) );


// const deptEmp = company.departments.reduce((acc, dept) => 
//  {acc[dept.name] = dept.employees.map((emp) => emp.name)
//     return acc;
//  },{});
// console.log(deptEmp);

console.log("hi")
setTimeout(()=>{console.log("TM 1")},0);

setImmediate(() => {console.log("IM 1")});
// setTimeout(()=>{console.log("TM 2")},0);
// console.log("hi")


// function debounce(fn, delay)
// {
//   let timeid;

//   return function(...args){
//     clearTimeout(timeid);

//     timeid=setTimeout(()=>{fn(...args)}, delay);
//   };
// }
// function sendMessage(msg){
//   console.log(msg);
// }

// const sendThroughDebounce = debounce(sendMessage, 5000);

// sendThroughDebounce("M");
// sendThroughDebounce("Ma");
// sendThroughDebounce("Man");
// sendThroughDebounce("Mana");
// sendThroughDebounce("Manav");

// function throttle(fn, delay)
// {
//   let lastTime;

//   return function(...args){
//     const now=Date.now();
//     if(now-lastTime < delay)  return;
//     lastTime=now;
//     return fn(...args);
//   };
// }
// function sendMessage(msg){
//   console.log(msg);
// }
// const sendThroughThrottle = throttle(sendMessage, 5000);

// console.log("hi");
// sendThroughThrottle("M");
// sendThroughThrottle("Ma");
// sendThroughThrottle("Man");
// sendThroughThrottle("Mana");
// sendThroughThrottle("Manav");
// console.log("hi");





// const data = [
//   {
//     userId: 1,
//     name: "Manav",
//     department: "Engineering",
//     projects: [
//       {
//         projectId: 101,
//         name: "Dashboard",
//         tasks: [
//           { id: 1, status: "completed", hours: 5 },
//           { id: 2, status: "pending", hours: 3 }
//         ]
//       },
//       {
//         projectId: 102,
//         name: "API",
//         tasks: [
//           { id: 3, status: "completed", hours: 8 }
//         ]
//       }
//     ]
//   },
//   {
//     userId: 2,
//     name: "Rahul",
//     department: "Engineering",
//     projects: [
//       {
//         projectId: 103,
//         name: "Mobile App",
//         tasks: [
//           { id: 4, status: "pending", hours: 6 }
//         ]
//       }
//     ]
//   },
//   {
//     userId: 3,
//     name: "Priya",
//     department: "HR",
//     projects: []
//   }
// ];

// const usernames = [];
// data.forEach((item) => usernames.push(item.name));
// console.log("usernames->", usernames);

// const usernames2=data.filter((item) => item.department==="Engineering")
// console.log(usernames2);

// const count = data.length;
// console.log(count);

// const projectnames=[];
// data.flatMap((item) => {return item.projects
// }).map((proj)=> projectnames.push(proj.name));
// console.log(projectnames);

// const alltasks=[];
// data.flatMap((user) => user.projects)
// .flatMap((proj) => proj.tasks)
// .map(task => alltasks.push(task));
// console.log(alltasks);

// const totaltaks = [];//error
// data.forEach((user) => {
//   user.forEach((proj)=> proj.tasks).map((task)=> totaltaks.push({name: user.name, totalTasks: task.length}));
// });
// console.log(totaltaks);

