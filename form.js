

    function formvalidation() {
        const user = document.getElementById('user').value.trim();
        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        if (!user) {
            alert('Please enter your name.');
            return false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email)) {
            alert('Please enter a valid email.');
            return false;
        }

        if (!password || password.length < 6) { 
            alert('Password must be at least 6 characters long.');
            return false;
        }

        
        return true;
    }
