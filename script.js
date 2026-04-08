document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('funRunForm');
    const list = document.getElementById('participantList');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const phone = document.getElementById('phone').value;
        const category = document.getElementById('category').value;
        const size = document.getElementById('size').value;

        const emptyMsg = document.querySelector('.empty-msg');
        if (emptyMsg) emptyMsg.remove();

        const item = document.createElement('div');
        item.className = 'participant-item';

        item.innerHTML = `
            <div>
                <strong>${name}</strong><br>
                <small>${email} | WA: ${phone}</small>
            </div>
            <div class="badges">
                <span class="badge bg-blue">${category}</span>
                <span class="badge bg-orange">Size: ${size}</span>
            </div>
        `;

        list.prepend(item);

        form.reset();

        alert(`Selamat ${name}, kamu berhasil mendaftar di kategori ${category}!`);
    });
});