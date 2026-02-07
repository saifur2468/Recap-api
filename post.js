const postload = () => {
    const url = 'https://jsonplaceholder.typicode.com/posts';
    fetch(url)
        .then(res => res.json())
        .then(json => {
            console.log(json);
            displaypostload(json);
        })
};


const displaypostload = (posts) => {
// 1.get the container 
    const postcontainer = document.getElementById("postcontainer");
    // console.log(postcontainer);
    // data ke repete korte de na 
      postcontainer.innerHTML=""
    posts.forEach(post => {
        console.log(post.title);
        // 2.create html  element
        const postcard =document.createElement("div");
         postcard.innerHTML = `
         <h2>${post.title} </h2>
    <p>${post.body}</p>
`
        // console.log(li);
        // 3 add li into container 

        postcontainer.appendChild(postcard);
    });
};