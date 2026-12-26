import {findAll,findById}from "../models/questions.js"
const DIFFICULTIES=["easy","medium","hard"];
export function listQuestions(req,res){
    const {search,topic,difficulty}=req.query;
    for(const value of [search,topic,difficulty]){
        if (value!==undefined && typeof value !=="string"){
            return res.status(400).json({message:"Filter must be strings"});
        }
    }
    res.json({data:findAll({search,topic,difficulty})});
    }
    export function getQuestion(req,res){
        const question=findById(req.questionId);
        if (!question){
            return res.status(404).json({message:"Question not found"});
        }
        res.json({data:question});
    }