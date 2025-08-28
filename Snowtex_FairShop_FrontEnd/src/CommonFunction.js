const BulkDataToStringFn = (e, fieldName) => {
  debugger;
  return e
    .map(function (val) {
      return val[fieldName];
    })
    .toString();
};
const StringToBulkDataFn = (x,y) => {
      return x==null?[]: x.split(',').map(function(tah){
          return  y.filter(f=>f.value==tah)[0];
        });
      }

const BulkDataToStringFnLabel = (e, fieldName) => {
  debugger;
  return e
    .map(function (val) {
      return val[fieldName].substring(0, val[fieldName].indexOf("-("));
    })
    .toString();
};

const BulkDataToStringFnLabel1 = (e, fieldName) => {
  debugger;
  return e
    .map(function (label) {
      return label[fieldName].substring(0, label[fieldName].indexOf("-("));
    })
    .toString();
};

const BulkDataToStringFnCustom = (e, fieldName) => {
  debugger;
  var one = [];
  var res = e.map(function (val) {
    return val[fieldName];
  });
  //  .toString();
  let custom = res;
  //  .join("--");
  res.forEach((element) => {
    one.push(element + "--");
  });
  one.toString();
  console.log(one);
  return one;
};

const reloadPageFn = (pageVal) => {
  const reloadCountVal = localStorage.getItem(pageVal);
  // debugger
  //console.log(reloadCountVal);
  if (reloadCountVal < 1) {
    localStorage.setItem(pageVal, String(reloadCountVal + 1));
    window.location.reload();
  } else {
    localStorage.removeItem(pageVal);
  }
};
const RoundValueFn = (val) => {
  return Math.round(val);
};


const RequisitionTypeList = [ 
                              {label: "", value: -1 },
                              {label: "Point of Sales (POS)", value: 1 },
                              {label: "Without Point of Sales (POS)", value: 0 }
                            ];

const OrderTypeList = [ 
                        {label: "", value: 0 },
                        {label: "Waiting For Confirmation", value: 1 },
                        { label: "Waiting For Package", value: 2 },
                        {label: "Waiting For  Delivery", value: 3 },
                        {label: "Delivered", value: 4 },
                        {label: "Rejected", value: 7},
                        {label: "Waiting For Payment", value: 5 },
                        {label: "Payment completed", value: 6 } 
                      ];

    const CheckBalance = (Balance,NewAmount,OldAmount = 0 ) => {
      return ((Balance+OldAmount) - NewAmount); 
    };


export {
  BulkDataToStringFn,
  StringToBulkDataFn,
  reloadPageFn,
  RoundValueFn,
  BulkDataToStringFnCustom,
  BulkDataToStringFnLabel,
  RequisitionTypeList,
  OrderTypeList,
  CheckBalance
};
