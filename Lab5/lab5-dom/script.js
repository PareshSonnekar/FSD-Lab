function addElement() {
  let para = document.createElement("p");
  para.innerText = "New Element Added";
  document.getElementById("container").appendChild(para);
}