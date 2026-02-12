const http = require('http');
const express = require('express');
const path = require('path');
const constants =  require('./config/app')
const productRoute = require('./routes/admin')
const adminRoute = require('./routes/admin')
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const session = require('express-session');
const flash = require('connect-flash');
const frondEndRoutes = require('./routes/frontend');

const app = express();
// config environment variables
dotenv.config({path:"./.env"});
// serve a public folder inside files
app.use(express.static(path.join(__dirname,'public')));
// set template engine
app.set("view engine",'pug');
// Parse application/x-www-form-urlencoded (HTML forms)
app.use(express.urlencoded({ extended: true }));
// to pass json data
app.use(express.json());

// create session for store session values
app.use(session({
    secret:"secret",
    resave: false,
    saveUninitialized : false,
}));

// flash message
app.use(flash());
// make errors variable available on view files
app.use((req,res,next)=>{
    res.locals.errors = req.flash('errors')[0] || {};
    res.locals.old = req.flash('old')[0] || {};
    res.locals.success = req.flash('success')[0] || {};
    res.locals.user = req.session.user;
    next();
})

app.listen(process.env.PORT,'127.0.0.1',()=>{
    console.log("localhost");
})

// connect with mongo db
mongoose.connect(process.env.DB_CONNECTION_LOCAL).then(conn=>{
    console.log("connected");
}).catch(error=>{
    console.log("errir",error);
});

// to use variables on pug template
app.locals.constants = constants;
app.use('/',frondEndRoutes);
app.use('/admin',adminRoute);
// app.use("/",(req,res)=>{
//     res.render("index",);
// })
