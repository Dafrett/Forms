    
    
    let form = document.getElementById("myForm");
    
    
    // JavaScript code for form validation


form.addEventListener("submit", function(event) {

  
  
  
	// Prevent form from submitting

  event.preventDefault();

        validateValue();

      });



function validateValue() {



      // Retrieve the input field value

      let input = document.getElementById("inputField").value;

      // Regular expression pattern for alphanumeric input

      let regexPttrn = /^[a-zA-Z0-9]*$/;

      // Check if the input value matches the pattern

      if (input === "") {
        window.alert('Alphanumeric value(Letters and Numbers) is required!');
      
      } else if (!regexPttrn.test(input)){

        window.alert('Input Invalid. Alphanumeric values(Letters and Numbers) only!');

      } else {
        
      

        // Valid input: display confirmation and submit the form

      
        window.alert('Your input is valid and form was submitted');
        form.submit();


      

        // Invalid input: display error message (line 33?)

        

         }
        
        }