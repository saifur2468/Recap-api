const LoadData=() =>{
    fetch('https://jsonplaceholder.typicode.com/todos/1')
      .then(response => response.json())
      .then(json => console.log(json));

  };  

  const loadpost=()=>{
    const url ='https://jsonplaceholder.typicode.com/posts';
    fetch(url)
    .then(res=>res.json())
    .then(json=>{
        console.log(json);
        displaypost(json);
    })
  };

 
  const displaypost =(posts) => {
    posts.forEach(post => {
        console.log(post);
    });
 };