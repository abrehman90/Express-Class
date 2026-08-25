const express = require("express");
const app = express()

app.set("view engine", "ejs");
app.set('views', './views');
app.use(express.urlencoded({ extended: true }));

const user = {
    username: 'Abdul',
    email: 'abd@gmail.com',
    isAdmin: true,
}

app.get('/', (req, res) => {
    res.render('index', {
        ...user,
        title: 'Home | Peak Sol',
        currentPage: 'home',
        content: "<h1> Hello Hi by by </h1>",
        items: ['laptop', 'umair', 'mouse']
    })
})

app.get('/about', (req, res) => {
    res.render('about', {
        ...user,
        title: 'About | Peak Sol',
        currentPage: 'about',
    })
})

app.get('/contact', (req, res) => {
    res.render('contact', {
        ...user,
        title: 'Contact | Peak Sol',
        currentPage: 'contact',
        sent: false,
        sentName: '',
    })
})

app.post('/contact', (req, res) => {
    res.render('contact', {
        ...user,
        title: 'Contact | Peak Sol',
        currentPage: 'contact',
        sent: true,
        sentName: req.body.name || '',
    })
})

app.listen(3002, () => console.log('running'))
