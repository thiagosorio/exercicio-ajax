document.addEventListener('DOMContentLoaded', () => {

    const avatarElement = document.querySelector('.profile-avatar');
    const nameElement = document.querySelector('.profile-name');
    const usernameElement = document.querySelector('.profile-username');
    const repoElement = document.getElementById('repo');
    const followersElement = document.getElementById('followers');
    const followingElement = document.getElementById('following');
    const linkElement = document.querySelector('.profile-link');

    fetch('https://api.github.com/users/thiagosorio')
        .then(response => {
            if (!response.ok) {
                throw new Error(`Erro na requisição: ${response.status}`);
            }
            return response.json();
        })

        .then(data => {
            avatarElement.src = data.avatar_url;
            nameElement.innerText = data.name;
            usernameElement.innerText = data.login;
            repoElement.innerText = data.public_repos;
            followersElement.innerText = data.followers;
            followingElement.innerText = data.following;
            linkElement.href = data.html_url;
        })

        .catch(erro => {
            console.error(erro.message);
        })
})