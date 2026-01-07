// api calling wit async await
const getDetails = async() => {
  // request data gathering logic
  const userid = document.getElementById("userid").value;
  const para = document.getElementById("simple");
  const result = document.getElementById("sample");
  //validation logic
  if (userid ==""){
    alert("Please enter user id");
    return;
  }
  para.style.display = "block";
  //bussiness logic
  try {
      const [userresult,postresult] = await Promise.all([fetch(`https://jsonplaceholder.typicode.com/users/${userid}`),
        fetch(`https://jsonplaceholder.typicode.com/posts?userid=${userid}`),])
      const userdata = await userresult.json();
      const postdata = await postresult.json();
      console.log(postdata);
      result.innerHTML =`
      <h2>${userdata.name}</h2>
      <p>${userdata.email}</p>
      <h3>Posts:</h3>
      <p>${postdata.title}</p>
      
      ` ;
      
  } 
  catch(error) {
    result.innerHTML = "<h3>Something went Wrong!!</h3>";
  }
}