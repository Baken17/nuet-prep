const questions=[
    {id:1,question:"Solve the equation 2x+6=14",topic:"Algebra",difficulty:"easy",options:["2","4","6","8"],correctAnswer:1},
    {id:2,question:"Find the roots of the equation x^2-5x+6=0",topic:"Algebra",difficulty:"medium",options:["1 and 6","2 and 3","-2 and -3","0 and 5"],correctAnswer:1},
    {id:3,question:"Find the area of a circle with radius 3",topic:"Geometry",difficulty:"easy",options:["3π","6π","9π","12π"],correctAnswer:2},
    {id:4,question:"Two dice are rolled. What is the probability that the sum is 7?",topic:"Probability",difficulty:"medium",options:["1/12","1/9","1/6","1/4"],correctAnswer:2},
    {id:5,question:"Which statement must be true if the argument is valid?",topic:"Critical Thinking",difficulty:"hard",options:["The conclusion is always true","All premises are true","If the premises are true, the conclusion is true","The conclusion is false"],correctAnswer:2},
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

let nextId = 1;

for (const item of questions) {
    if (item.id >= nextId) {
        nextId = item.id + 1;
    }
}

export function createQuestion(data) {
    const question = {
        id: nextId,
        question: data.question,
        topic: data.topic,
        difficulty: data.difficulty,
        options: data.options,
        correctAnswer: data.correctAnswer
    };

    nextId++;
    questions.push(question);

    return question;
}

export function updateQuestion(id, changes) {
    const question = findById(id);

    if (!question) {
        return null;
    }

    if (changes.question !== undefined) {
        question.question = changes.question;
    }

    if (changes.topic !== undefined) {
        question.topic = changes.topic;
    }

    if (changes.difficulty !== undefined) {
        question.difficulty = changes.difficulty;
    }

    if (changes.options !== undefined) {
        question.options = changes.options;
    }

    if (changes.correctAnswer !== undefined) {
        question.correctAnswer = changes.correctAnswer;
    }

    return question;
}

export function deleteQuestion(id) {
    const index = questions.findIndex((item) => item.id === id);

    if (index === -1) {
        return false;
    }

    questions.splice(index, 1);

    return true;
}
