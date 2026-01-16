 
       
        const firstNameInput = document.getElementById('firstName');
        const lastNameInput = document.getElementById('lastName');
        const submitBtn = document.getElementById('submitBtn');
        const resetBtn = document.getElementById('resetBtn');
        const result = document.getElementById('result');
        const displayName = document.getElementById('displayName');

       
        function capitalizeFirstLetter(str) {
           
            if (str.length === 0) return str;
            
         
            return str.charAt(0).toUpperCase() + str.slice(1);
        }

       
        submitBtn.addEventListener('click', function() {
           
            const firstName = firstNameInput.value.trim();
            const lastName = lastNameInput.value.trim();
            
          
            if (firstName === '' || lastName === '') {
                alert('Please enter both first name and last name!');
                return;
            }
            
           
            const capitalizedFirstName = capitalizeFirstLetter(firstName.toLowerCase());
            const capitalizedLastName = capitalizeFirstLetter(lastName.toLowerCase());
            
           
            displayName.textContent = capitalizedFirstName + ' ' + capitalizedLastName;
            result.classList.remove('hidden');
        });

       
        resetBtn.addEventListener('click', function() {
           
            firstNameInput.value = '';
            lastNameInput.value = '';
            
            
            result.classList.add('hidden');
            displayName.textContent = '';
        });

       
        lastNameInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                submitBtn.click();
            }
        });
