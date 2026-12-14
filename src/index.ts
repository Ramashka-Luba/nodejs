import express from 'express';
import cors from 'cors';
import {v1} from "uuid";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const products = [{id: 1, title: 'tomato'}, {id: 2, title: 'orange'}]
const addresses = [{id: 1, value: 'Nezavisimosti 12'}, {id: 2, value: 'Selickaga 11'}]

//GET

// получить все products (http://localhost:3000/products)
app.get('/products', (req, res) => {
    if (req.query.title) {
        res.send(products.filter((p) => p.title.includes((req.query.title as string))));
    } else {
        res.send(products);
    }
});
// получить products по имеющийся букве в title (http://localhost:3000/products?title=o)
app.get('/products/:id', (req, res) => {
    let product = products.find(p => p.id === +req.params.id)

    if (product) {
        res.send(product);
    } else {
        res.send(404);
    }
});
// получить products по title (http://localhost:3000/products/tomato)
app.get('/products/:productTitle', (req, res) => {
    let product = products.find(p => p.title === req.params.productTitle)

    if (product) {
        res.send(product);
    } else {
        res.send(404);
    }
});

app.get('/addresses', (req, res) => {
    res.send(addresses);
});
app.get('/addresses/:id', (req, res) => {
    let address = addresses.find(p => p.id === +req.params.id)

    if (address) {
        res.send(address);
    } else {
        res.send(404);
    }
});

// DELETE

app.delete('/products/:id', (req, res) => {
    for (let i = 0; i < products.length; i++) {
        if (products[i]?.id === +req.params.id) {
            products.splice(i, 1);
            res.send(204);
            return
        }
    }
    res.send(404);
});

// CREATE

app.post('/products', (req, res) => {
    const newProduct = {id: 3, title: req.body.title};
    products.push(newProduct)

    res.status(201).send(newProduct);
});

// UPDATE

app.put('/products/:id', (req, res) => {
    let product = products.find(p => p.id === +req.params.id);
    if (product) {
        product.title = req.body.title;
        res.send(product);
    } else {
        res.send(404);
    }
});


app.listen(PORT, () => {
    console.log(`Example app listening on port ${PORT}`);
});