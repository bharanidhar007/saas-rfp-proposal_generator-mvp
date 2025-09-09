const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer();
const { parseDocx, parsePdf } = require('../services/parser');
const { generateStructuredDraft } = require('../services/openai');
const { generateDocxFromJson, generatePdfFromJson } = require('../services/docgen');
const { uploadBuffer, getPresignedUrl } = require('../services/s3');
const prisma = require('../prisma/client');
const jwt = require('jsonwebtoken');

function authMiddleware(req,res,next){
  const header = req.headers.authorization;
  if(!header) return res.status(401).json({error:'unauth'});
  const token = header.split(' ')[1];
  try{
    const data = jwt.verify(token, process.env.JWT_SECRET);
    req.user = data;
    next();
  }catch(e){res.status(401).json({error:'unauth'})}
}

router.post('/upload', authMiddleware, upload.single('file'), async (req,res)=>{
  try{
    const file = req.file;
    let text = '';
    if(!file) return res.status(400).json({error:'no file'});
    if(file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || file.originalname.endsWith('.docx')){
      text = await parseDocx(file.buffer);
    } else if(file.mimetype === 'application/pdf' || file.originalname.endsWith('.pdf')){
      text = await parsePdf(file.buffer);
    } else {
      text = file.buffer.toString('utf8');
    }
    // generate structured draft (may call OpenAI)
    const json = await generateStructuredDraft(text);

    // create files
    const docxBuffer = await generateDocxFromJson(json);
    const pdfBuffer = await generatePdfFromJson(json);

    const baseKey = `documents/${req.user.userId}/${Date.now()}`;
    const docxKey = `${baseKey}.docx`;
    const pdfKey = `${baseKey}.pdf`;

    // upload to s3 (requires AWS env)
    if(process.env.S3_BUCKET){
      await uploadBuffer(docxKey, docxBuffer, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
      await uploadBuffer(pdfKey, pdfBuffer, 'application/pdf');
    } else {
      console.log('S3_BUCKET not set; skipping upload - files remain on server only (not implemented)');
    }

    await prisma.document.create({
      data: {
        userId: req.user.userId,
        s3Key: docxKey,
        originalName: file.originalname
      }
    });

    const docxUrl = process.env.S3_BUCKET ? getPresignedUrl(docxKey, 60*20) : null;
    const pdfUrl = process.env.S3_BUCKET ? getPresignedUrl(pdfKey, 60*20) : null;

    res.json({docxUrl, pdfUrl, structuredDraft: json});
  }catch(e){
    console.error(e);
    res.status(500).json({error: e.message});
  }
});

module.exports = router;
