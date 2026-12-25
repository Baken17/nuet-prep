const questions=[
    {id:1,question:"Solve the equation 2x+6=14",topic:"Algebra",difficulty:"easy"},
    {id:2,question:"FInd the roots of the equation x^2-5x+6=0", topic:"Algebra",difficulty:"medium"},
    {id:3,question:"Find the area of a circle with radius 3",topic:"Geometry",difficulty:"easy"},
    {id:4,question:"Two dice are rolled. What is the probability that the sum is 7?",topic:"Probability",difficulty:"medium"},
    {id:5,question:"Which statement must be true if the argument is valid?",topic:"Critical Thinking",difficulty:"hard"},
];
export function findAll({search,topic,difficulty}={}){
    let result=questions;
    if(search){
        const text=search.toLowerCase();
        result=result.filter((item)=>item.question.toLowerCase().includes(text));
    }
    if(topic){
        result=result.filter((item)=>item.topic===topic);
    }
    if(difficulty){
        result=result.filter((item)=>item.difficulty===difficulty);
    }
    return result;
}
export function findById(id){
    return questions.find((item)=>item.id===id)?? null;
}