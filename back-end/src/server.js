import express from 'express'; 

import {MongoClient, ServerApiVersion} from 'mongodb';



const articleInfo = 
[
    {name: 'learn-node', upvotes: 0, comments: []}, 
    {name: 'learn-express', upvotes: 0, comments: []}, 
    {name: 'learn-react', upvotes: 0, comments: []}
];

const app = express(); 


app.use(express.json()); // Middleware to parse JSON bodies 
// LET DB;

let db;
async function connectDB() {

    const uri ='mongodb://localhost:27017';

    const client = new MongoClient(uri, {
        serverApi: {
            version: ServerApiVersion.v1,
            strict: true,
            deprecationErrors: true

        } 
        
    });

    await client.connect(); // add async in route
    db =client.db('full-stack-react-db');

}

app.get('/api/articles/:name', async (req, res) => {
    const {name} = req.params;

    const article = await db.collection('article').findOne({ name });
    res.json(article);
});



// app.get('/api/articles/:name', async (req, res) => { // async function connectDB()
//     const {name} = req.params;

//     const uri ='mongodb://localhost:27017';

//     const client = new MongoClient(uri, {
//         serverApi: {
//             version: ServerApiVersion.v1,
//             strict: true,
//             deprecationErrors: true

//         } 
        
//     });

//     await client.connect(); // add async in route

//     const db = client.db('full-stack-react-db');
//     const article = await db.collection('article').findOne({ name });
// // changes
//     res.json(article);

// });


async function start(){
    await connectDB();
    app.listen(8000, () => { 
    console.log('Server is running on http://localhost:8000'); 
});
}

// app.get('/hello', (req, res) => { 
//     res.send('Hello, world!'); 
// }); 

// app.post('/hello', (req, res)=> { 
//     res.send('Hello, world! ' + req.body.name + ' (POST)'); 
// }); 


app.post('/api/articles/:name/upvotes', async (req, res) => {

    const updatedArticle = await db.collection('article').findOneAndUpdate(
        { name: req.params.name },
        { $inc: { upvotes: 1 } }, {
            returnDocument: 'after'
        }
    );
    res.json(updatedArticle);
});


// app.post('/api/articles/:name/comment/', (req, res) => {
//     const {postedBy, text} = req.body;
//     const articles = articleInfo.find(article => article.name === req.params.name);
//     if (articles) {
//         articles.comments.push({postedBy, text});
//         res.json(articles.comments);
//     } else {
//         res.status(404).send('Article not found');
//     }
// });


app.post('/api/articles/:name/comment/', async (req, res) => {
    const {postedBy, text} = req.body;
    const newcomment = {postedBy, text};
    const articles = articleInfo.find(article => article.name === req.params.name);

    const updateComment = await db.collection('article').findOneAndUpdate(
        { name: req.params.name },
        { $push: { comments: newcomment } }, {
            returnDocument: 'after'
        }
    );

    res.json(updateComment);
});

start();