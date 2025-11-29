const btn = document.getElementById('btn');
const stars = document.querySelectorAll('.stars i');

document.querySelectorAll('.rating-group').forEach(group => {
    const stars = group.querySelectorAll('.stars i');
    const hiddenInput = group.querySelector('input[type="hidden"]');

    stars.forEach(star => {
        star.addEventListener('click', () => {
            let rating = star.getAttribute('data-value');

            // Update the hidden input value so it sends to Formspree
            hiddenInput.value = rating;

            // Update ONLY stars in this specific group
            stars.forEach(s => {
                if (s.getAttribute('data-value') <= rating) {
                    s.classList.add('gold', 'fas');
                    s.classList.remove('far');
                } else {
                    s.classList.add('far');
                    s.classList.remove('gold', 'fas');
                }
            });
        });
    });
});


document.getElementById('reviewForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Stop normal submission
    
    let allFilled = true;
    const requiredInputs = this.querySelectorAll('[required]');
    requiredInputs.forEach(input => {
        if (!input.value.trim()) {
            allFilled = false;
        }
    });

    // Check every rating group has a value
    const ratingGroups = document.querySelectorAll('.rating-group input[type="hidden"]');
    ratingGroups.forEach(input => {
        if (input.value === "0") {
            allFilled = false;
        }
    });

    if (!allFilled) {
        Swal.fire({
            icon: 'warning',
            title: 'Oops!',
            text: 'Please fill all fields before submitting!',
            confirmButtonColor: '#ff9800'
        });
    } else {
        // Show success popup
        Swal.fire({
            icon: 'success',
            title: 'Success!',
            text: 'Thank you for choosing us!',
            showConfirmButton: false,
            timer: 2500
        });

        // Submit form after popup
        setTimeout(() => {
            e.target.submit();
        }, 1200);
    }
});

function btnService() {
    alert('More services on the way... Please bear with us!');
}
btn.addEventListener('click', btnService)