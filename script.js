document.getElementById('recommendation-form').addEventListener('submit', function(event) {
    event.preventDefault();
    const newRec = document.getElementById('new-recommendation').value;
    if (newRec.trim() !== '') {
        const recDiv = document.createElement('div');
        recDiv.className = 'recommendation';
        recDiv.innerHTML = `<p>"${newRec}" - Anonymous</p>`;
        document.querySelector('#recommendations').insertBefore(recDiv, document.getElementById('recommendation-form'));
        document.getElementById('new-recommendation').value = '';
        alert('Recommendation added successfully!');
    }
});