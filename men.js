function fun(imageSrc, titleText,prsss){

let mainDiv = document.createElement('div');
mainDiv.setAttribute('class', 'main_div');


// ---------------- PRODUCT SECTION ----------------

let productDiv = document.createElement('div');
productDiv.setAttribute('class', 'pop');

let imgDiv = document.createElement('div');
imgDiv.setAttribute('class', 'img_div');

let img = document.createElement('img');
img.setAttribute("src", imageSrc);

imgDiv.appendChild(img);

let titleDiv = document.createElement('div');
titleDiv.setAttribute('class', 'aureva');

let h2 = document.createElement('h2');
h2.innerText = titleText;

titleDiv.appendChild(h2);

let priceDiv = document.createElement('div');
priceDiv.setAttribute('class', 'p_tag');

let price1 = document.createElement('a');
price1.innerHTML = 'Rs. ';

let price = document.createElement('a');
price.innerHTML = prsss;
price.setAttribute('id','prices');

priceDiv.append(price1, price);


let quantityDiv = document.createElement('div');
quantityDiv.setAttribute('class', 'quantity');

let minusBtn = document.createElement('button');
minusBtn.innerText = '-';
minusBtn.addEventListener('click', pops);

let qtyText = document.createElement('p');
qtyText.innerText = '1';
qtyText.setAttribute('id','p_tags');

let plusBtn = document.createElement('button');
plusBtn.innerText = '+';
plusBtn.addEventListener('click', popss);

quantityDiv.append(minusBtn, qtyText, plusBtn);

productDiv.append(imgDiv, titleDiv, priceDiv, quantityDiv);



// ---------------- SVG BACK BUTTON ----------------

let backLink = document.createElement('a');
backLink.setAttribute('href','men.html');

let svg = document.createElementNS("http://www.w3.org/2000/svg","svg");
svg.setAttribute("width","24");
svg.setAttribute("height","24");
svg.setAttribute("fill","blackColor");
svg.setAttribute("viewBox","0 0 16 16");

let path = document.createElementNS("http://www.w3.org/2000/svg","path");
path.setAttribute("d","M1 8a7 7 0 1 0 14 0A7 7 0 0 0 1 8m15 0A8 8 0 1 1 0 8a8 8 0 0 1 16 0m-4.5-.5a.5.5 0 0 1 0 1H5.707l2.147 2.146a.5.5 0 0 1-.708.708l-3-3a.5.5 0 0 1 0-.708l3-3a.5.5 0 1 1 .708.708L5.707 7.5z");

svg.appendChild(path);
backLink.appendChild(svg);



// ---------------- BILLING SECTION ----------------

let billingDiv = document.createElement('div');
billingDiv.setAttribute('class', 'pop');

let billTitle = document.createElement('h1');
billTitle.innerText = 'Billing';

billingDiv.appendChild(billTitle);


// input 1
let in1 = document.createElement('div');
in1.setAttribute('class','name');

let in1_inp = document.createElement('input');
in1_inp.placeholder = 'First name';

in1.appendChild(in1_inp);


// input 2
let in2 = document.createElement('div');
in2.setAttribute('class','name');

let in2_inp = document.createElement('input');
in2_inp.placeholder = 'Last name';

in2.appendChild(in2_inp);


// input 3
let in3 = document.createElement('div');
in3.setAttribute('class','name');

let in3_inp = document.createElement('input');
in3_inp.placeholder = 'Address';

in3.appendChild(in3_inp);


// input 4
let in4 = document.createElement('div');
in4.setAttribute('class','name');

let in4_inp = document.createElement('input');
in4_inp.placeholder = 'Pin code';

in4.appendChild(in4_inp);


// input 5
let in5 = document.createElement('div');
in5.setAttribute('class','name');

let in5_inp = document.createElement('input');
in5_inp.placeholder = 'Mobile number';

in5.appendChild(in5_inp);



// ---------------- BUY NOW BUTTON ----------------

let buttonDiv = document.createElement('div');
buttonDiv.setAttribute('class','buttons');

let buyBtn = document.createElement('button');

let buyLink = document.createElement('a');
buyLink.setAttribute('href','men.html');
buyLink.innerText = 'Buy Now';

buyBtn.appendChild(buyLink);
buttonDiv.appendChild(buyBtn);


// append billing
billingDiv.append(in1,in2,in3,in4,in5,buttonDiv);


// ---------------- FINAL ----------------

mainDiv.append(productDiv, backLink, billingDiv);

document.body.appendChild(mainDiv);

}



// ---------------- QUANTITY ----------------

var clickss = 1;

function pops(){

clickss--;

if(clickss < 1){
clickss = 1;
}

document.getElementById('p_tags').innerHTML = clickss;
document.getElementById('prices').innerHTML = clickss * 299;

}

function popss(){

clickss++;

document.getElementById('p_tags').innerHTML = clickss;
document.getElementById('prices').innerHTML = clickss * 299;

}