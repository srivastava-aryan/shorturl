import shortid from 'shortid';
import URL from '../models/url.models.js';

async function handleGenerateNewShortUrl(req, res){ 
    const body = req.body;
    if(!body.url)return res.status(400).json({error:'url is required'});
    const shortID = shortid(8); 
    await URL.create({
        shortId:shortID,
        redirectUrl:body.url,
        visitHistory:[]
    });
    return res.status(201).json({id:shortID});
    
}

async function handleGetAnalytics(req,res){
    const shortId = req.params.shortId;
    const result = await URL.findOne({shortId});
    if(!result){
        return res.status(404).json({error:'Short URL not found'});
    }
    return res.json({
        totalClicks: result.visitHistory.length,
        analytics: result.visitHistory
    });
}

export{
    handleGenerateNewShortUrl, handleGetAnalytics 
}

