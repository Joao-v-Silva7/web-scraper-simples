import axios from "axios";
import * as cheerio from "cheerio"
import express from 'express';

const app = express();
const URL = 'https://www.globo.com/';
const PORT = 3000;

app.get("/posts", async (req, res) =>{
    try {
        const posts = await scraperPosts();
        res.status(200).json({posts});
    } catch {
        res.status(500).json({
            message: 'Error fetching posts',
        });
    }
})

async function scraperPosts() {
    const response = await axios(URL);
    const html = response.data;
    const $ = cheerio.load(html); //colocando "$" pra representar o html;
    const posts = [];

    $(".post-row.with-6-posts .post").each(function(){
        const url = $(this).find(".post__link").attr("href");
        const title = $(this).find(".post__title").text();
        posts.push({
            url,
            title
        });
    })
    return posts;
}

app.listen(PORT, ()=> {
    console.log(`Server rodando na URL: http://localhost:${PORT}`)
})
