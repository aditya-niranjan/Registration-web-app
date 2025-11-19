document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('applicationForm');
    const responseCard = document.getElementById('responseCard');
    const formHint = document.getElementById('formHint');

    // Clear all error messages
    const clearErrors = () => {
        document.querySelectorAll('.error-msg').forEach(el => {
            el.textContent = '';
            el.style.display = 'none';
        });
        formHint.classList.remove('error-text');
    };

    // Display validation errors inline
    const showErrors = (errors) => {
        clearErrors();
        let errorMessages = [];
        
        for (const [field, message] of Object.entries(errors)) {
            const errorSpan = document.getElementById(`error-${field}`);
            if (errorSpan) {
                errorSpan.textContent = message;
                errorSpan.style.display = 'block';
                errorMessages.push(message);
            }
        }
        
        formHint.textContent = errorMessages.join(' ');
        formHint.classList.add('error-text');
    };

    // Validate form inputs
    const validateForm = (formData) => {
        const errors = {};

        // Full Name validation
        if (!formData.fullName || formData.fullName.trim() === '') {
            errors.fullName = 'Full name is required.';
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!formData.email || !emailRegex.test(formData.email)) {
            errors.email = 'Provide a valid email address.';
        }

        // Phone validation
        const phoneRegex = /^[0-9+\-() ]{7,15}$/;
        if (!formData.phone || !phoneRegex.test(formData.phone)) {
            errors.phone = 'Phone should be 7-15 digits (numbers, spaces, +, -, parentheses).';
        }

        // Program validation
        if (!formData.program || formData.program === '') {
            errors.program = 'Select a program to continue.';
        }

        // Intake validation
        if (!formData.intake || formData.intake === '') {
            errors.intake = 'Choose your preferred intake month.';
        }

        // Consent validation
        if (!formData.consent) {
            errors.consent = 'Please confirm your information is accurate.';
        }

        return errors;
    };

    // Format and display successful submission
    const renderSuccess = (data) => {
        const html = `
            <h2 class="fade-in">Application Received</h2>
            <p class="muted">Submitted on ${data.submittedAt}</p>
            <ul>
                <li><strong>Applicant:</strong> ${data.fullName}</li>
                <li><strong>Email:</strong> ${data.email}</li>
                <li><strong>Phone:</strong> ${data.phone}</li>
                <li><strong>Program:</strong> ${data.program}</li>
                <li><strong>Intake:</strong> ${data.intake}</li>
                <li><strong>Statement:</strong> ${data.statement}</li>
            </ul>
            <p class="muted" style="margin-top: 1.5rem;">Application ID: <code>${data.applicationId}</code></p>
            <button type="button" class="secondary-btn" id="editBtn">Edit Application</button>`;
        
        responseCard.innerHTML = html;
        responseCard.removeAttribute('hidden');
        responseCard.style.display = 'block';
        responseCard.classList.remove('error');
        responseCard.classList.add('fade-in');
        
        // Hide the form card
        form.closest('.card').style.display = 'none';
        
        // Scroll to response card
        setTimeout(() => {
            responseCard.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
        
        // Add edit button handler
        document.getElementById('editBtn').addEventListener('click', function() {
            restoreForm(data);
        });
    };

    // Format current date/time
    const formatDateTime = () => {
        const now = new Date();
        const options = {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true
        };
        return now.toLocaleString('en-IN', options);
    };

    // Generate unique application ID
    const generateApplicationId = () => {
        return 'APP-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5).toUpperCase();
    };

    // Restore form with previous data for editing
    const restoreForm = (data) => {
        document.getElementById('fullName').value = data.fullName;
        document.getElementById('email').value = data.email;
        document.getElementById('phone').value = data.phone;
        document.getElementById('program').value = data.program;
        document.getElementById('intake').value = data.intake;
        document.getElementById('statement').value = data.statement === 'No personal statement was provided.' ? '' : data.statement;
        document.getElementById('consent').checked = true;
        
        // Show form and hide response
        form.closest('.card').style.display = 'block';
        responseCard.style.display = 'none';
        responseCard.setAttribute('hidden', '');
        
        // Scroll to form
        form.scrollIntoView({ behavior: 'smooth', block: 'start' });
    };

    // Save to localStorage (for demo purposes)
    const saveToStorage = (data) => {
        try {
            let applications = JSON.parse(localStorage.getItem('applications')) || [];
            applications.push(data);
            localStorage.setItem('applications', JSON.stringify(applications));
            return true;
        } catch (e) {
            console.warn('Could not save to localStorage:', e);
            return false;
        }
    };

    // Handle form submission
    form.addEventListener('submit', function (event) {
        event.preventDefault();
        clearErrors();
        formHint.textContent = 'Processing...';
        formHint.classList.remove('error-text');
        responseCard.classList.remove('fade-in');

        // Gather form data
        const formData = {
            fullName: document.getElementById('fullName').value.trim(),
            email: document.getElementById('email').value.trim().toLowerCase(),
            phone: document.getElementById('phone').value.trim(),
            program: document.getElementById('program').value,
            intake: document.getElementById('intake').value,
            statement: document.getElementById('statement').value.trim() || 'No personal statement was provided.',
            consent: document.getElementById('consent').checked
        };

        // Validate
        const errors = validateForm(formData);
        
        if (Object.keys(errors).length > 0) {
            showErrors(errors);
            return;
        }

        // Add metadata
        formData.submittedAt = formatDateTime();
        formData.applicationId = generateApplicationId();

        // Save to localStorage
        saveToStorage(formData);

        // Display success
        renderSuccess(formData);
    });

    // Optional: Clear response when typing in form
    form.addEventListener('input', function () {
        if (!responseCard.hasAttribute('hidden')) {
            clearErrors();
        }
    });

    form.addEventListener('change', function () {
        if (!responseCard.hasAttribute('hidden')) {
            clearErrors();
        }
    });
});
