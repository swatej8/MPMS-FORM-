/**
 * 📊 Survey Data Entry Logic - Google Sheets Integration
 * Developed for MPMS Surveyor Field Portal
 */

const form = document.getElementById('survey-form');
const loader = document.getElementById('loader');
const statusContainer = document.getElementById('status-container');
const statusMessage = document.getElementById('status-message');
const submitBtn = document.getElementById('submit-btn');

/**
 * ✅ YOUR GOOGLE SCRIPT URL UPDATED!
 */
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwmkm6sVOmnc8STJHdjwruR1YskRwE0HNdAWNFmEzTbwVAsr7nPFZ8EdFz2xEmGhJ0P/exec';

form.addEventListener('submit', async (e) => {
    e.preventDefault();

    // 1. Show loading state
    form.classList.add('hidden');
    loader.classList.remove('hidden');
    submitBtn.disabled = true;

    try {
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);

        // Add current timestamp for logging
        data.timestamp = new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' });

        // 2. Send POST request to Google Apps Script
        // SENIOR TIP: Using text/plain prevents CORS "Preflight" errors with Google Apps Script
        await fetch(SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            cache: 'no-cache',
            headers: {
                'Content-Type': 'text/plain'
            },
            body: JSON.stringify(data)
        });

        // 3. Handle Success (Delayed for UX effect)
        setTimeout(() => {
            loader.classList.add('hidden');
            statusContainer.classList.remove('hidden');

            statusMessage.innerHTML = `
                <div class="success-alert">
                    <h2 style="font-size: 1.6rem; margin-bottom: 0.6rem;">✅ सबमिट यशस्वी! (Success!)</h2>
                    <p style="margin-bottom: 1.2rem; font-size: 1rem;">डेटा गुगल शीटमध्ये रेकॉर्ड केला आहे. / Data synced to Google Sheet.</p>
                </div>
            `;
        }, 1200);

    } catch (error) {
        console.error('Submission Error:', error);
        loader.classList.add('hidden');
        statusContainer.classList.remove('hidden');

        statusMessage.innerHTML = `
            <div class="error-alert">
                <h2 style="font-size: 1.5rem; margin-bottom: 0.5rem;">❌ त्रुटी! (Error!)</h2>
                <p>सबमिट करताना समस्या आली: ${error.message}</p>
            </div>
        `;

        // Re-enable form after 3 seconds on error
        setTimeout(() => {
            statusContainer.classList.add('hidden');
            form.classList.remove('hidden');
            submitBtn.disabled = false;
        }, 3500);
    }
});

// Reset logic for New Entry
document.getElementById('new-entry-btn').addEventListener('click', () => {
    form.reset();
    document.getElementById('surveyDate').valueAsDate = new Date(); // Reset date to today
    statusContainer.classList.add('hidden');
    form.classList.remove('hidden');
    submitBtn.disabled = false;
});
