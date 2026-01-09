import express from "express";
import bodyParser from "body-parser"


var app = express();
var port = 3000;

app.use(express.static("public"));
app.use(bodyParser.urlencoded({extended:true}));

const weekday = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
const d = new Date();
let day = weekday[d.getDay()];
let date = d.getDate();
const month = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const m = new Date();
let mName = month[m.getMonth()];

console.log(date,mName,day)

let data_item = ["Welcome to your to do list", "Press Add Button for add new task"]

let work_data = ["Welcome to your to do list", "Press Add Button for add new task"]


// console.log(data_item.indexOf(data_item.forEach(item)))

// const checkbox_ID = req.body.checkboxvalue;


// data_item.forEach(item=>{console.log(data_item.indexOf(item))})


app.get("/",(req,res)=>{
    res.render("index.ejs",{
        data_items: data_item,
        date:date,
        day:day,
        month:mName
    });
})



app.post("/",(req,res)=>{
    const newTask = req.body.task
    data_item.push(newTask)
    res.redirect('/');

});

app.post("/delete",(req,res)=>{
    docume

    // items.findByIdAndRemove(checkbox_ID);
    // res.redirect('/');
});



app.listen(port,()=>{
    console.log(`server is running on port ${port}`);
})
