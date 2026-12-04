var form = document.getElementById("feedbackForm");
var feedbackList = document.getElementById("feedbackList");
if(form){
    form.addEventListener("submit", function(event){
        event.preventDefault();
        var name = document.getElementById("name").value.trim();
        var email = document.getElementById("email").value.trim();
        var rating = document.getElementById("rating").value;
        var message = document.getElementById("message").value.trim();
        var error = document.getElementById("error");
        if(name == "" || email == "" || rating == "" || message == ""){
            error.innerHTML = "Please fill in all the fields!";
            return;
        }
        var emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/i;
        if(!emailPattern.test(email)){
            error.innerHTML = "Please enter a valid email address!";
            return;
        }
        if(name.length < 2){
            error.innerHTML = "Name should contain at least 2 characters.";
            return;
        }
        if(message.length < 5){
            error.innerHTML = "Please write at least 5 characters in your feedback. We are all earss to hear";
            return;
        }
        error.innerHTML = "";
        var noFeedback = document.getElementById("noFeedback");
        if (noFeedback){
            noFeedback.remove();
        }
        var review = document.createElement("div");
        review.className = "review";
        var customerName = document.createElement("h3");
        customerName.textContent = "😊 " + name;
        var customerRating = document.createElement("p");
        customerRating.className = "stars";
        customerRating.textContent = "Rating: " + "⭐".repeat(Number(rating));
        var customerMessage = document.createElement("p");
        customerMessage.textContent = message;
        review.appendChild(customerName);
        review.appendChild(customerRating);
        review.appendChild(customerMessage);
        feedbackList.prepend(review);
        form.reset();
        alert("Thank you for sharing your feedback!");
    });
}
