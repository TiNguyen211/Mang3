let str = prompt("Nhap vao 1 chuoi");
let result = "";

for (let i = 0; i < str.length; i++) {
    let char = str[i];
    if (char == char.toUpperCase()) {
        result += char.toUpperCase();
    } else {
        result += char.toUpperCase();
    }
}

document.write(result);