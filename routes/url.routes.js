import express from 'express';
import { handleGenerateNewShortUrl , handleGetAnalytics } from '../controllers/url.controllers.js';

const router = express.Router();

router.post("/", handleGenerateNewShortUrl);

router.get("/analytics/:shortId", handleGetAnalytics);

//  module.exports = router;
export default router;