function funs(imageSrc, titleText,prsss){

let mainDiv = document.createElement('div');
mainDiv.setAttribute('class', 'main_div');


// ---------------- PRODUCT SECTION ----------------

let productDiv = document.createElement('div');
productDiv.setAttribute('class', 'pop');

let imgDiv = document.createElement('div');
imgDiv.setAttribute('class', 'img_div');

let img = document.createElement('img');
// img.setAttribute("src", "wm2.png");
img.setAttribute("src", imageSrc);

imgDiv.appendChild(img);

let titleDiv = document.createElement('div');
titleDiv.setAttribute('class', 'aureva');

let h2 = document.createElement('h2');
// h2.innerText = 'Aureva Bracelets';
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


// ---------------- BILLING SECTION ----------------

let billingDiv = document.createElement('div');
billingDiv.setAttribute('class', 'pop');

let billTitle = document.createElement('h1');
billTitle.innerText = 'Billing';
billingDiv.appendChild(billTitle);


// in1
let in1 = document.createElement('div');
let in1_inp = document.createElement('input');
in1.setAttribute('class','name');
in1_inp.setAttribute('type','text');
in1_inp.setAttribute('placeholder','First name');
in1.appendChild(in1_inp);

// in2
let in2 = document.createElement('div');
let in2_inp = document.createElement('input');
in2.setAttribute('class','name');
in2_inp.setAttribute('type','text');
in2_inp.setAttribute('placeholder','Last name');
in2.appendChild(in2_inp);

// in3
let in3 = document.createElement('div');
let in3_inp = document.createElement('input');
in3.setAttribute('class','name');
in3_inp.setAttribute('type','text');
in3_inp.setAttribute('placeholder','Address');
in3.appendChild(in3_inp);

// in4
let in4 = document.createElement('div');
let in4_inp = document.createElement('input');
in4.setAttribute('class','name');
in4_inp.setAttribute('type','text');
in4_inp.setAttribute('placeholder','Pin code');
in4.appendChild(in4_inp);

// in5
let in5 = document.createElement('div');
let in5_inp = document.createElement('input');
in5.setAttribute('class','name');
in5_inp.setAttribute('type','text');
in5_inp.setAttribute('placeholder','Mobile number');
in5.appendChild(in5_inp);


// Buy Button Div
let buttonDiv = document.createElement('div');
buttonDiv.setAttribute('class','buttons');

let buyBtn = document.createElement('button');
buyBtn.innerText = 'Buy Now';

buttonDiv.appendChild(buyBtn);

// Append billing fields
billingDiv.append(in1, in2, in3, in4, in5, buttonDiv);


// ---------------- FINAL APPEND ----------------

mainDiv.append(productDiv, billingDiv);
document.body.appendChild(mainDiv);

}


// ---------------- QUANTITY FUNCTIONS ----------------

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