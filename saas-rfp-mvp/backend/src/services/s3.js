const AWS = require('aws-sdk');
const s3 = new AWS.S3({
  region: process.env.AWS_REGION,
  accessKeyId: process.env.AWS_ACCESS_KEY_ID,
  secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY
});
const BUCKET = process.env.S3_BUCKET;

function uploadBuffer(key, buffer, contentType) {
  return s3.upload({
    Bucket: BUCKET,
    Key: key,
    Body: buffer,
    ContentType: contentType
  }).promise();
}

function getPresignedUrl(key, expires=60*5) {
  return s3.getSignedUrl('getObject', { Bucket: BUCKET, Key: key, Expires: expires });
}

module.exports = { uploadBuffer, getPresignedUrl };
