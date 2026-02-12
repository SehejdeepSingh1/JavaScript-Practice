const accountId = 55
let accountEmail = "sehej@gmail.com"
var accountPassword = "12345"
accountCity = "delhi"
let accountState;

// accountId = 2 // not allowed


accountEmail = "sehej@ciena.com"
accountPassword = "33"
accountCity = "Punjab"

console.log(accountId);

/*
Prefer not to use var
because of issue in block and functional scope
*/


console.table([accountId, accountEmail, accountPassword, accountCity, accountState])