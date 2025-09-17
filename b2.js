let num = prompt("Nhap 1 chuoi so:");
let result = num[0];

for (let i = 1; i < num.length; i++) {
    if (num[i - 1] % 2 === 0 && num[i] % 2 === 0) {
      result += "-" + num[i];
    } else {
        result += num[i];
    }
}

document.write(result);
