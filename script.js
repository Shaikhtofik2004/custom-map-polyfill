let arr1 = [3, 2, 7, 8, 5, 6];
let arr2 = [10, 20, 30, 40];
let arr3 = [5, 9, 3];

Array.prototype.coustomeMap = (array, cb) => {
    let result = [];

    for (let i = 0; i < array.length; i++) {
        let val = cb(array[i]);
        result.push(val);
    }
    return result;
}

let one = Array.prototype.coustomeMap(arr1, (num) => {
    return num * 2;
});
console.log(one);


let two = Array.prototype.coustomeMap(arr2, (num) => {
    return num + 2;
});
console.log(two);




