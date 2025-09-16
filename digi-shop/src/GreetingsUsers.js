function GreetingsUsers() {
  const greetings = ["Hello", "Hi", "Good Morning"];
  const users = ["adam1", "eve1", "aditya09"];

  return (
    <div>
      {greetings.map((greet, index) => (
        <p key={index}>
          {greet} {users[index]}
        </p>
      ))}
    </div>
  );
}

export default GreetingsUsers;
