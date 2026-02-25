let orders = ["Đơn hàng A", "Đơn hàng B", "Đơn hàng C", "Đơn hàng D", "Đơn hàng E"];
let revenues = [1500, 2800, 1200, -500, 3200];
let orderReports=[];
let smth;
for(let i =0;i<orders.length;i++){
    orderReports.push(`${orders[i]} mang về ${revenues[i]} USD`);
}
console.log(orderReports);
function verify() {
 smth =    revenues.filter((value)=>{
        return value>0;
    })
}
verify();
let total = 0;
for(let i =0;i<smth.length;i++){
    if(smth[i]>0){
        total+=smth[i];
    }
}
console.log(`Tổng doanh thu hợp lệ: ${total} USD`);
