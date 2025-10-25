document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('attendance-form');
    const nameInput = document.getElementById('name');
    const list = document.getElementById('attendance-list');

    // Load attendance from localStorage
    let attendance = JSON.parse(localStorage.getItem('attendance')) || [];
    renderList();

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = nameInput.value.trim();
        if (name && !attendance.includes(name)) {
            attendance.push(name);
            localStorage.setItem('attendance', JSON.stringify(attendance));
            renderList();
            nameInput.value = '';
        }
    });

    function renderList() {
        list.innerHTML = '';
        attendance.forEach(function(name) {
            const li = document.createElement('li');
            li.textContent = name;
            list.appendChild(li);
        });
    }
});
