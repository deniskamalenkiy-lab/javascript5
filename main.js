const users = {};

for (let i = 1; i <= 10; i++) {
  const name = prompt(`Введите имя пользователя ${i}:`);
  const age = prompt(`Введите возраст пользователя ${i}:`);
  users[`Пользователь ${i}`] = {
    Имя: name,
    Возраст: age
  };
}

for (const userKey in users) {
  console.log(userKey);
  console.log(`Имя - ${users[userKey].Имя}`);
  console.log(`Возраст - ${users[userKey].Возраст}`);
}

console.log(users);