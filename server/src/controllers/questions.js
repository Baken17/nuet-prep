import {findAll,findById}from "../models/questions.js"
import * as questionsModel from "../models/questions.js";
const DIFFICULTIES=["easy","medium","hard"];
export function listQuestions(req,res){
    const {search,topic,difficulty}=req.query;
    for(const value of [search,topic,difficulty]){
        if (value!==undefined && typeof value !=="string"){
            return res.status(400).json({message:"Filter must be strings"});
        }
    }
        if (difficulty && !DIFFICULTIES.includes(difficulty)) {
        return res.status(400).json({ message: "Invalid difficulty" });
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

const FIELDS = [
    "question",
    "topic",
    "difficulty",
    "options",
    "correctAnswer"
];

function isValidBody(body) {
    return body !== null && typeof body === "object" && !Array.isArray(body);
}

function isValidField(field, value) {
    if (field === "question" || field === "topic") {
        return typeof value === "string" && value.trim() !== "";
    }

    if (field === "difficulty") {
        return DIFFICULTIES.includes(value);
    }

    if (field === "options") {
        return Array.isArray(value) && value.length === 4 && value.every((option) => typeof option === "string" && option.trim() !== "");
    }

    if (field === "correctAnswer") {
        return Number.isInteger(value) && value >= 0 && value <= 3;
    }

    return false;
}

export function createQuestion(req, res) {
    const data = req.body;

    if (!isValidBody(data)) {
        return res.status(400).json({ message: "Invalid request body" });
    }

    const fields = Object.keys(data);

    if (fields.length !== FIELDS.length) {
        return res.status(400).json({ message: "All fields are required" });
    }

    for (const field of fields) {
        if (!FIELDS.includes(field) || !isValidField(field, data[field])) {
            return res.status(400).json({ message: `Invalid field: ${field}` });
        }
    }

    const question = questionsModel.createQuestion(data);

    res.status(201).json({ data: question });
}

export function updateQuestion(req, res) {
    const question = questionsModel.findById(req.questionId);

    if (!question) {
        return res.status(404).json({ message: "Question not found" });
    }

    const changes = req.body;

    if (!isValidBody(changes)) {
        return res.status(400).json({ message: "Invalid request body" });
    }

    const fields = Object.keys(changes);

    if (fields.length === 0) {
        return res.status(400).json({ message: "No fields to update" });
    }

    for (const field of fields) {
        if (!FIELDS.includes(field) || !isValidField(field, changes[field])) {
            return res.status(400).json({ message: `Invalid field: ${field}` });
        }
    }

    const updatedQuestion = questionsModel.updateQuestion(
        req.questionId,
        changes
    );

    res.status(200).json({ data: updatedQuestion });
}

export function deleteQuestion(req, res) {
    const question = questionsModel.findById(req.questionId);

    if (!question) {
        return res.status(404).json({ message: "Question not found" });
    }

    questionsModel.deleteQuestion(req.questionId);

    res.status(204).send();
}