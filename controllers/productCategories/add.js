const Projects = require('../../models/productCategories')

const { brandsSchema } = require('../../validations/brands');
const addUser = async(req,res,next)=>{
    try{
        const {id} = req.user;
        const {error,value} = brandsSchema.validate(req.body)
        if (error) {
            return res.status(400).json({ message : error.details[0].message });
            }
        const project = await Projects.create(value);
        return res.json(project)
    }catch(e){
        next(e);
    }

}
module.exports = addUser;