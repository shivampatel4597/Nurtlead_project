const express = require('express')
const connectDb = require('./config/db')
const wordpressSubmission = require('./routes/wordpress/wordpressRoute')
const leads = require('./routes/frontend/lead')
const authRoutes = require("./routes/frontend/authRoutes")
const authMiddleware = require('./middlewares/autheMiddlware')
const user = require('./routes/frontend/user')
const task = require('./routes/frontend/task')
const customers = require('./routes/frontend/customer')
const app = express()
const cors = require('cors')


require('dotenv').config()
app.use(express.json())


app.use(cors())
app.use(express.urlencoded({ extended: true }));


// calling db connection
connectDb()

// for users
app.use("/api/auth", authRoutes)


// for wordpress webhook
app.use('/api/wordpress_submission', wordpressSubmission)

// for leads
app.use('/api/leads', authMiddleware,leads)

// for customer 
app.use('/api/customers', customers)
// for users
app.use('/api/users' ,user)

// for task assignment creation
app.use('/api/task',authMiddleware ,task)


app.get('/', (req, res) => {
    res.cookie("name", "shivam patel")
    res.send("<h1> hello this is crm server</h1>")
})

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`server is running on port ${PORT}`)
})