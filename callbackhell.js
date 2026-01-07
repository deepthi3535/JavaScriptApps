const student_details = () => {
  console.log("student info");

  setTimeout(() => {
    let rollnumbers = [1, 2, 3, 4];
    console.log(rollnumbers);

    setTimeout(() => {
      const data = {
        name: "deepu",
        qualification: "B.Tech"
      };

      console.log(`name is ${data.name}
qualification is ${data.qualification}
rollnumbers ${rollnumbers}`);
    }, 2000);

  }, 2000);
};

student_details();
