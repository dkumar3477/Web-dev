const data ={
    title: "MyPhone 18",
    description: "very good phone is deep beetroot Color",
    button1: "₹25000",
    button2: "buynow",
  };


  const dataReadyToStore = JSON.stringify(data);
  localStorage.setItem("myNewData", dataReadyToStore);
  localStorage.setItem("myName" , "Raj Vardhan");

  const getLSdata = localStorage.getItem("myName");

  document
  .querySelector("body")
  .appendChild(document.createElement("div").innerText = getLSdata);
