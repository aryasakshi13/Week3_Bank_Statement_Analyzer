const fs = require("fs");
const path = require("path");

const data = fs.readFileSync("bank_statements.csv", "utf-8")
console.log(data)
const sperateLines = data.trim().split("\n");
const heading = sperateLines[0].split(",")
const result = [];

for(let i =1;i<sperateLines.length;i++){
    const values = sperateLines[i].split(",");
    const obj = {};

  
     for(let j= 0;j<heading.length;j++){
        let key = heading [j].trim();
        let value = values[j]? values[j].trim(): "";
        //  if(i==1){
        // console.log(key, "=>", value, "| type:", typeof value);
        //  }

        if(key === "Amount"){
            value = Number(value);
        }
    //      if (i === 1 && key === "Amount") {
    //        console.log("After:", typeof value);
    //    }
        obj[key] = value ;

    

        // obj[heading[j]]=values[j]
    }
        
        result.push(obj);
    // obj.Anount = Number(obj.Anount)
    // result.push(obj);


}

//  Sorting the trasaction by date 
//  Here we will use new Date function to convert the string type into date object 

result.sort((a,b)=>{
    return new Date(a.Date)- new Date(b.data)
})

//  Filter and Analyze 
//  total credits and debits for each account holder
const AccountHolderlist = {}

result.forEach(txn =>{
     const name = txn.AccountHolder

    if(!AccountHolderlist[name]){
        AccountHolderlist[name] = {
            totalCredit: 0,
            totalDebit: 0

        };
    }

    if(txn.Type === "Credit"){
       AccountHolderlist[name].totalCredit += txn.Amount;
      
    }
    else{
        AccountHolderlist[name].totalDebit+= txn.Amount;
    }
     
});

  console.log(AccountHolderlist);

 const largestTxn = {}

 result.forEach(transaction =>{
    const name = transaction.AccountHolder

     if(!largestTxn[name]){
        largestTxn[name] =transaction.Amount;

     }else{
         if(Math.abs(transaction.Amount)>Math.abs(largestTxn[name])){
            largestTxn[name] =transaction.Amount;
         }
         
     }
 });
    console.log(largestTxn);
//     result.forEach(txn => {
//   console.log("Remarks:", `"${txn.Remarks}"`);
// });

    // const salaryTransactions = result
    // .filter(transaction => transaction.Remarks.toLowerCase().includes("salary"))
    //      .map(transaction => transaction.TransactionID);

  
    //   console.log(salaryTransactions);

    const salaryTransactionMap = {};

    result.forEach(txn => {
        const name = txn.AccountHolder;

  if (!salaryTransactionMap[name]) {
    salaryTransactionMap[name] = [];
  }

  if (
    txn.Remarks &&
    txn.Remarks.trim().toLowerCase().includes("salary")
  ) {
    salaryTransactionMap[name].push(txn.TransactionID);
  }
});


     const summary = [];

      for(const name in AccountHolderlist){
    //     const salaryIndex = salaryTransactions
    //     .filter(txn =>txn.AccountHolder === "Neha Patel")
    //     .map(txn => txn.TransactionID);


       summary.push({
        AccountHolder: name,
        TotalCredit: AccountHolderlist[name].totalCredit,
        totalDebit: AccountHolderlist[name].totalDebit,
        largestTxn: largestTxn[name] || 0,
        salaryTransactions: salaryTransactionMap[name]||[]
       });

     }  

    console.log(summary);
     
    let csvOutput = "AccountHolder,TotalCredit,totalDebit,largestTx,salaryTransactions\n";

    summary.forEach(item => {
        csvOutput += 
        `${item.AccountHolder},` +
        `${item.TotalCredit},` +
        `${item.totalDebit},` +
        `${item.largestTxn},` +
        `${item.salaryTransactions.join("|")}"\n`;
    });

    fs.writeFileSync("bank_summary.csv",csvOutput, "utf-8");
   







 

//     const finalResult = Object.keys(result).map(name =>({
//         AccountHolder: name,
//         TotalCredit: summary[name].TotalCredit,
//         TotalDebit: summary[name].TotalDebit,
//         LargestTransaction: summary[name].LargestTransaction,
//         salaryTransactions: salaryTransactions[name].salaryTransactions
//     }));

//     console.log(finalResult);
    
//     const cssvHeaders = ["AccountHolder", "TotalCredit","TotalDebit","LargestTransaction","salaryTransacton"];
//     const cssvRows = finalResult.map(user =>{
//         return [
//             user.AccountHolder,
//             user.TotalCredit,
//             user.TotalDebit,
//             user.LargestTransaction,
//             `"${user.salaryTransactions.join(";")}"`
//         ].join(",")});

//         const csvContent = [csvHeaders.join(","), ...csvRows].join("\n");

//         fs.writeFileSync(path.join(__dirname, "bank_summary.csv"), csvContent, "utf-8");
//         console.log("bank_summary.csv saved");

         


        