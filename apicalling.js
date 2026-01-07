// api calling with async await
const postsinfo =async() =>{
  try {
    const result = await fetch("https://jsonplaceholder.typicode.com/posts")
    const data = await result.json();
    console.log(data);
  }
  catch (error) {
    console.log(error)
  }
}
postsinfo();