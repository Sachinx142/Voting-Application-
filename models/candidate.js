const mongoose = require('mongoose');

const candidateSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
    },
    party:{
        type:String,
        required:true,
    },
    age:{
        type:Number,
        required:true,
    },
    // array of objects which contains user id and vote date and time
    votes:[
          {
            user:{
                type:mongoose.Schema.Types.ObjectId,
                ref:'User',
                required:true,
            },
            voteAt:{
                type:Date,
                default:Date.now(),
            }
          }
    ],
    // total vote count of the candidate
    voteCount:{
        type:Number,
        default:0,
    }
})

const Candidate = mongoose.model('Candidate',candidateSchema);
module.exports = Candidate