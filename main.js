const question = document.querySelectorAll('.q');
question.forEach(
    function(question) {
        question.addEventListener('click' , function(){
            const answer = question.nextElementSibling;
            const plusIcon = question.querySelector('.pls');
            const minusIcon = question.querySelector('.mns');

            if(answer.style.display === "block") {
                answer.style.display = "none";
                plusIcon.style.display = "block";
                minusIcon.style.display = "none";
            }
            else {
                answer.style.display = "block";       
                plusIcon.style.display = "none";
                minusIcon.style.display = "block";
            }

        });
    }
)



