const API = {

    categories: "api/categories.php",

    quizzes: "api/quizzes.php",

    questions: "api/questions.php"

};

async function getJSON(url){

    try{

        const response = await fetch(url);

        return await response.json();

    }
    catch(error){

        console.error(error);

        return null;

    }

}