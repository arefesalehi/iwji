import React from 'react'
import articleModel from '@/models/article'
import AllArticle from '@/components/templates/articles/AllArticle'
import ConnectToDB from '@/configs/db'


const page = async () => {
    await ConnectToDB()
    const articles = await articleModel.find({ publish: true }).populate('creator')


    return (
        <>
            <AllArticle articles={JSON.parse(JSON.stringify(articles))} />
        </>
    )
}

export default page
