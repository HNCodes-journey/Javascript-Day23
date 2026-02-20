//Question 1: Sum two values
function sum(v1,v2){
    console.log(v1 + v2);
    
}
sum(5,1);
//Question 2: Check the even value and return
function isEven(num){
    if(num %2 === 0){
            return true;
    }
    else{
            return false
    }  
}
console.log(isEven(4));
console.log(isEven(5));

//Question 3: Return the square

function square(num){
    square = num * num;
    return square;
}
console.log(square(4));

//Question 4:  Return largest value 
function largest(v1, v2){
    if(v1 >v2){
        return v1;
    }
    else{
        return v2;
    }
}
console.log( largest(4 ,5));


// Question 5 : Reverse string function
function reversed(str){
    let reverse = "" ;
    for(let i = str.length-1 ; i>=0 ; i--){
        reverse += str[i];
    } 
    return reverse;
}
console.log(reversed("cat"));

//Question 6:
function countVowels(str) {
  let count = 0;

  for (let i = 0; i < str.length; i++) {
    let ch = str[i];

    if (
      ch === "a" ||
      ch === "e" ||
      ch === "i" ||
      ch === "o" ||
      ch === "u"
    ) {
      count++;
    }
  }

  return count;
}

console.log(countVowels("javascript"));


