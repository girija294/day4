document.getElementById('addProfileBtn').addEventListener('click', () => {
    const name = prompt("Enter Name:");
    if (!name) return;

    const role = prompt("Enter Role:");
    if (!role) return;

    // Create card
    const card = document.createElement('div');
    card.classList.add('card');

    const title = document.createElement('h2');
    title.textContent = name;

    const description = document.createElement('p');
    description.textContent = role;

    const removeBtn = document.createElement('button');
    removeBtn.textContent = "Remove";
    removeBtn.classList.add('remove-btn');
    removeBtn.onclick = () => card.remove();

    card.appendChild(title);
    card.appendChild(description);
    card.appendChild(removeBtn);

    document.getElementById('cardContainer').appendChild(card);
});
