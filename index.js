const express = require("express")
const { read_file, write_file } = require("./fs/file-manager")
require("dotenv").config()
const cors = require("cors")
const uuid = require("uuid")
const { write } = require("node:fs")
const { json } = require("body-parser")
const { title } = require("node:process")

const app = express()
const PORT = process.env.PORT || 3000
app.use(cors())
app.use(express.json())
///////////////////////////product////////////////////////////
app.get("/get_all_products", (req, res) => {
    const products = read_file("product.json")

    res.status(200).json(products)
})

app.post("/add_product", (req, res) => {
    const { title, quantity } = req.body
    const products = read_file("product.json")

    products.push({
        id: uuid.v4(),
        title,
        quantity
    })

    write_file("product.json", products)

    res.status(201).json({
        message: "added new product"
    })

})

app.get("/get_one_product/:id", (req, res) => {
    const { id } = req.params

    const products = read_file("product.json")

    const foundedProduct = products.find((item) => item.id === id)
    if (!foundedProduct) {
        return res.status(404).json({
            message: "product not found"
        })
    }
    res.status(200).json(foundedProduct)

})

app.patch("/update_product/:id", (req, res) => {
    const { id } = req.params
    const { title, quantity } = req.body

    const products = read_file("product.json")
    const foundedProduct = products.find((item) => item.id === id)
    if (!foundedProduct) {
        return res.status(404).json({
            message: "product not found"
        })
    }

    products.forEach((item) => {
        if (item.id === id) {
            item.title = title ? title : item.title,
                item.quantity = quantity ? quantity : item.quantity
        }
    });

    write_file("product.json", products)

    res.status(200).json({
        message: "updated"
    })

})

app.delete("/delete_product/:id", (req, res) => {
    const { id } = req.body

    const products = read_file("product.json")
    const foundedProduct = products.find((item) => item.id === id)
    if (!foundedProduct) {
        return res.status(404).json({
            message: "product not found"
        })
    }

    products.forEach((item, idx) => {
        if (item.id === id) {
            products.splice(idx, 1)
        }
    });

    write_file("product.json", products)

    res.status(200).json({
        message: "deleted"
    })
})

///////////////////////////fruit////////////////////////////
app.get("/get_all_fruit", (req, res) => {
    const fruitt = read_file("fruit.json")

    res.status(200).json(fruitt)
})

app.post("/add_fruit", (req, res) => {
    const { name, quantity } = req.body
    const fruitt = read_file("fruit.json")

    fruitt.push({
        id: uuid.v4(),
        name,
        quantity
    })

    write_file("fruit.json", fruitt)

    res.status(201).json({
        message: "added new fruit"
    })

})

app.get("/get_one_fruit/:id", (req, res) => {
    const { id } = req.params

    const fruitt = read_file("fruit.json")

    const foundedFruit = fruitt.find((item) => item.id === id)
    if (!foundedFruit) {
        return res.status(404).json({
            message: "product not found"
        })
    }
    res.status(200).json(foundedFruit)

})

app.patch("/update_fruit/:id", (req, res) => {
    const { id } = req.params
    const { name, quantity } = req.body

    const fruitt = read_file("product.json")
    const foundedFruit = fruitt.find((item) => item.id === id)
    if (!foundedFruit) {
        return res.status(404).json({
            message: "fruit not found"
        })
    }

    fruitt.forEach((item) => {
        if (item.id === id) {
            item.name = name ? name : item.name,
                item.quantity = quantity ? quantity : item.quantity
        }
    });

    write_file("fruit.json", fruitt)

    res.status(200).json({
        message: "updated"
    })

})

app.delete("/delete_fruit/:id", (req, res) => {
    const { id } = req.body

    const fruitt = read_file("fruit.json")
    const foundedFruit = fruitt.find((item) => item.id === id)
    if (!foundedFruit) {
        return res.status(404).json({
            message: "fruit not found"
        })
    }

    fruitt.forEach((item, idx) => {
        if (item.id === id) {
            fruitt.splice(idx, 1)
        }
    });

    write_file("fruit.json", fruitt)

    res.status(200).json({
        message: "deleted"
    })
})


app.listen(PORT, () => {
    console.log("Server is running at: ", PORT);

})
///////////////////////////books////////////////////////////
app.get("/get_all_books", (req, res) => {
    const books = read_file("books.json");
    res.status(200).json(books);
});

app.post("/add_book", (req, res) => {
    const { title, author, pages } = req.body;
    const books = read_file("books.json");

    books.push({
        id: uuid.v4(),
        title,
        author,
        pages
    });

    write_file("books.json", books);

    res.status(201).json({
        message: "Yangi kitob muvaffaqiyatli qo'shildi"
    });
});

app.get("/get_one_book/:id", (req, res) => {
    const { id } = req.params;
    const books = read_file("books.json");

    const foundBook = books.find((item) => item.id === id);
    if (!foundBook) {
        return res.status(404).json({
            message: "Kitob topilmadi"
        });
    }
    res.status(200).json(foundBook);
});

app.patch("/update_book/:id", (req, res) => {
    const { id } = req.params;
    const { title, author, pages } = req.body;

    const books = read_file("books.json");
    const foundBook = books.find((item) => item.id === id);

    if (!foundBook) {
        return res.status(404).json({
            message: "Yangilash uchun kitob topilmadi"
        });
    }

    books.forEach((item) => {
        if (item.id === id) {
            item.title = title ? title : item.title;
            item.author = author ? author : item.author;
            item.pages = pages ? pages : item.pages;
        }
    });

    write_file("books.json", books);

    res.status(200).json({
        message: "Kitob ma'lumotlari yangilandi"
    });
});

app.delete("/delete_book/:id", (req, res) => {
    const { id } = req.params;

    const books = read_file("books.json");
    const foundBook = books.find((item) => item.id === id);

    if (!foundBook) {
        return res.status(404).json({
            message: "O'chirish uchun kitob topilmadi"
        });
    }

    const updatedBooks = books.filter((item) => item.id !== id);

    write_file("books.json", updatedBooks);

    res.status(200).json({
        message: "Kitob tizimdan o'chirildi"
    });
});

///////////////////////////users////////////////////////////
app.get("/get_all_users", (req, res) => {
    const users = read_file("users.json")

    res.status(200).json(users)
})

app.post("/add_user", (req, res) => {
    const { name, email } = req.body
    const users = read_file("users.json")

    users.push({
        id: uuid.v4(),
        name,
        email
    })

    write_file("users.json", users)

    res.status(201).json({
        message: "yangi foydalanuvchi qo'shildi"
    })
})

app.get("/get_one_user/:id", (req, res) => {
    const { id } = req.params

    const users = read_file("users.json")

    const foundedUser = users.find((item) => item.id === id)
    if (!foundedUser) {
        return res.status(404).json({
            message: "foydalanuvchi topilmadi"
        })
    }
    res.status(200).json(foundedUser)
})

app.patch("/update_user/:id", (req, res) => {
    const { id } = req.params
    const { name, email } = req.body

    const users = read_file("users.json")
    const foundedUser = users.find((item) => item.id === id)
    if (!foundedUser) {
        return res.status(404).json({
            message: "foydalanuvchi topilmadi"
        })
    }

    users.forEach((item) => {
        if (item.id === id) {
            item.name = name ? name : item.name,
                item.email = email ? email : item.email
        }
    });

    write_file("users.json", users)

    res.status(200).json({
        message: "ma'lumotlar yangilandi"
    })
})

app.delete("/delete_user/:id", (req, res) => {
    const { id } = req.params

    const users = read_file("users.json")
    const foundedUser = users.find((item) => item.id === id)
    if (!foundedUser) {
        return res.status(404).json({
            message: "foydalanuvchi topilmadi"
        })
    }

    users.forEach((item, idx) => {
        if (item.id === id) {
            users.splice(idx, 1)
        }
    });

    write_file("users.json", users)

    res.status(200).json({
        message: "foydalanuvchi o'chirildi"
    })
})

///////////////////////////musics////////////////////////////
app.get("/get_all_music", (req, res) => {
    const songs = read_file("music.json")

    res.status(200).json(songs)
})

app.post("/add_music", (req, res) => {
    const { title, singer } = req.body
    const songs = read_file("music.json")

    songs.push({
        id: uuid.v4(),
        title,
        singer
    })

    write_file("music.json", songs)

    res.status(201).json({
        message: "yangi musiqa qo'shildi"
    })
})

app.get("/get_one_music/:id", (req, res) => {
    const { id } = req.params

    const songs = read_file("music.json")

    const foundedSong = songs.find((item) => item.id === id)
    if (!foundedSong) {
        return res.status(404).json({
            message: "musiqa topilmadi"
        })
    }
    res.status(200).json(foundedSong)
})

app.patch("/update_music/:id", (req, res) => {
    const { id } = req.params
    const { title, singer } = req.body

    const songs = read_file("music.json")
    const foundedSong = songs.find((item) => item.id === id)
    if (!foundedSong) {
        return res.status(404).json({
            message: "musiqa topilmadi"
        })
    }

    songs.forEach((item) => {
        if (item.id === id) {
            item.title = title ? title : item.title,
                item.singer = singer ? singer : item.singer
        }
    });

    write_file("music.json", songs)

    res.status(200).json({
        message: "musiqa ma'lumotlari yangilandi"
    })
})

app.delete("/delete_music/:id", (req, res) => {
    const { id } = req.params

    const songs = read_file("music.json")
    const foundedSong = songs.find((item) => item.id === id)
    if (!foundedSong) {
        return res.status(404).json({
            message: "musiqa topilmadi"
        })
    }

    songs.forEach((item, idx) => {
        if (item.id === id) {
            songs.splice(idx, 1)
        }
    });

    write_file("music.json", songs)

    res.status(200).json({
        message: "musiqa o'chirildi"
    })
})

app.listen(PORT, () => {
    console.log("Server is running at: ", PORT);

})