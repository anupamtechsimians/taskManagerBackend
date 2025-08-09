const User = require('../../models/User');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const {jwt_secret} = require('../../config/keys');
const sequelize = require('../../config/database');
const create = async (req, res, next) => {
  const t = await sequelize.transaction();
  try {
    const { name, email, password, metaData  } = req.body;
   
    const emailExist = await User.findOne({where:{ email: email}});
    if(emailExist) {
      await t.rollback();
      return res.status(400).json({message:"email already exist"})
    }

    // Hash the password using bcrypt
    const hashedPassword = await bcrypt.hash(password, 10);
    // Create the user with the hashed password
    const user = await User.create({ name, email, password: hashedPassword,isSuper:1,metaData });
    const access_token =  jwt.sign(
      { id: user.id,name, email: user.email},
      jwt_secret,
      { expiresIn: '2d' }
    );
    await t.commit();
    res.status(201).json({access_token,user});
  } catch (err) {
    await t.rollback();
    next(err);
  }
};

module.exports = create;
