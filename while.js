let sum = 0;

while (true) {
  let num = Number(prompt("Nhập vào một số để cộng dồn (Nhập số 0 để chốt):"));

  if (num === 0) {
    break;
  }
  sum = sum + num;
}

console.log("Tổng các số bạn vừa nhập là:" + sum);
