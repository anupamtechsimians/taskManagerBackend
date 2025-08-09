require("dotenv").config();

module.exports={
    jwt_secret:process.env.JWT_SECRET,
    s3:{
        bucket:process.env.BUCKET,
        access_key:process.env.ACCESS_KEY,
        secret_key:process.env.SECRET_KEY,
    },
    db:{string:"postgresql://neondb_owner:npg_CZN3azj2udwA@ep-aged-voice-a1zm8zha-pooler.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require",
      conf:{
      pool: {
        max: 10, 
        min: 0,
        acquire: 30000,
        idle: 10000
      },
      logging: true,
    }}
}