const searchBtn = document.getElementById("searchBtn");
const profile = document.getElementById("profile");

searchBtn.addEventListener("click", () => {

  const username = document.getElementById("username").value;

  fetch(`https://api.github.com/users/${username}`)

    .then(response => response.json())

    .then(data => {

      profile.innerHTML = `
      
        <div class="profile-card">

          <img src="${data.avatar_url}">

          <h2>${data.name}</h2>

          <p>${data.bio}</p>

          <p>Followers: ${data.followers}</p>

          <p>Following: ${data.following}</p>

          <p>Repositories: ${data.public_repos}</p>

        </div>
      `;
    })

    .catch(error => {
      console.log(error);
    });

});