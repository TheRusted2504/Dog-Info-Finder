async function findDog() {
  const id = document.getElementById('dogId').value.trim();
  const dogInfoDiv = document.getElementById('dogInfo');

  if (id === '') {
    dogInfoDiv.innerHTML = 'Please enter a Dog ID!';
    return;
  }

  try {
    const response = await fetch(`https://dog-vidi.vercel.app/dogs/${id}`);
    if (!response.ok) throw new Error('Dog not found');

    const dog = await response.json();
    dogInfoDiv.innerHTML = `
      <div>
        <strong>Name:</strong> ${dog.name} <br>
        <strong>Breed:</strong> ${dog.breed} <br>
        <strong>Age:</strong> ${dog.age} year(s)
      </div>
    `;
  } catch (err) {
    dogInfoDiv.innerHTML = '❌ Dog not found!';
  }
}
