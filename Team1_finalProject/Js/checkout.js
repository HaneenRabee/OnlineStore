document.addEventListener('DOMContentLoaded', () => {
    document.querySelector('form').addEventListener('submit', function(event) {
        event.preventDefault(); // Prevent form submission

        // Get form values
        const name = document.getElementById('name').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const country = document.getElementById('country').value.trim();
        const address = document.getElementById('address').value.trim();
       // const city = document.getElementById('city') ? document.getElementById('city').value : ''; // Ensure city is defined
        const paymentMethod = document.querySelector('input[name="payment"]:checked');
        const shippingMethod = document.querySelector('input[name="shipping"]:checked');

        let isValid = true;
        let errorMessage = '';

        // Validation checks
        if (name === '') {
            errorMessage += 'Full Name is required.\n';
            isValid = false;
        }

        const phonePattern = /^01[0-9]{9}$/;
        if (!phonePattern.test(phone)) {
            errorMessage += 'Please  enter a valid phone number (e.g., 0123456789).\n';
            isValid = false;
        }

        if (country === '') {
            errorMessage += 'Country is required.\n';
            isValid = false;
        }

        if (address === '') {
            errorMessage += 'Address is required.\n';
            isValid = false;
        }

       /* if (city === '') {
            errorMessage += 'Please select a city (governorate).\n';
            isValid = false;
        }*/

        if (!paymentMethod) {
            errorMessage += 'Please select a payment method.\n';
            isValid = false;
        }

        if (!shippingMethod) {
            errorMessage += 'Please select a shipping method.\n';
            isValid = false;
        }

        // If the form is valid, show a success message
        if (isValid) {
            console.log("Form is valid");
            Swal.fire({
                text: "Your order has been successfully placed!",
                icon: "success"
            });
        } else {
            // Show error messages if the form is invalid
            alert(errorMessage);
        }
    });
});