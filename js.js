function ChangeMoney(){
    let amountValue = +document.getElementById("amount").value || 0; //* thêm dấu + đầu lệnh - để chuyển dữ liệu thành số *//
    let From = document.getElementById("FromCurrency").value;
    let To = document.getElementById("ToCurrency").value;

    let result = amountValue * (From / To);

    console.log("Số tiền nhập vào là: " + amountValue);
    console.log("Số tiền đã đổi thành là: " + result);

    document.getElementById("result").innerHTML = result.toLocaleString() + " " + (To == "1" ? "VND" : "USD");

}

