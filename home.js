validpin=1234

const transactionData=[]


// function to get input values

function getInputNumber(id){
    const inputField=parseInt(document.getElementById(id).value)
  
    return inputField;

}


function getInputValue(id){
    const inputField=document.getElementById(id).value
    return inputField;
}

// function to get innnerText

function getInnerText(id){
    const element=parseInt(document.getElementById(id).innerText)
    
    return element;
}

// funcation to set innerText

 function setInnerText(value){
    const avabile=document.getElementById('aveavile-balance').innerText=value

 }

//  funcation toggle

function handelToggle(id){

     const forms=document.getElementsByClassName('form')
      for(const form of forms){
        form.style.display='none'
       
    }

    document.getElementById(id).style.display='block'

}

// color toggleid

function colorToggle(id){
 
      const colors=document.getElementsByClassName('form-btn')

    for(const btn of colors){
        btn.classList.remove('border-[#0874f2]','bg-[#874f20d]')
        btn.classList.add('border-gray-300')
    }

    document.getElementById(id).classList.remove('border-gray-300')
    document.getElementById(id).classList.add('border-[#0874f2]','bg-[#874f20d]')
}




document.getElementById('btn-add').addEventListener('click',function(e){
    e.preventDefault()

const bank = getInputValue('bank')
const accountNumber = document.getElementById('account-number').value
const amount = getInputNumber('add-amount')

if(amount<=0){
    alert('invalid amount')
    return;
}



const pin = getInputNumber('add-pin')
const avabile = getInnerText('aveavile-balance')

if(accountNumber.length < 11){
 alert('please provide valid account number')
 return;
}

if(pin !== validpin){

    alert('please provied valid pin')
    return;
}



const total = amount + avabile
setInnerText(total)

const data = {
    name: 'add money',
    date: new Date().toLocaleString()
}

transactionData.push(data)



})


// toggling  

document.getElementById('add-btn').addEventListener('click',function(e){

    e.preventDefault()
   handelToggle('add-money-parent')
   
   colorToggle('add-btn')
    


})


document.getElementById('cash-btn').addEventListener('click',function(){

     handelToggle('cash-out-parent')
     colorToggle('cash-btn')


})


document.getElementById('transfer-btn').addEventListener('click',function(){
    
    handelToggle('trasnfer-mony')
   

   colorToggle('transfer-btn')
    




})

document.getElementById('get-btn').addEventListener('click',function(){
   
    
    handelToggle('get-bonous')

        colorToggle('get-btn')

})


document.getElementById('pay-btn').addEventListener('click',function(){

    handelToggle('pay-bil')
     colorToggle('pay-btn')

})

document.getElementById('trans-btn').addEventListener('click',function(){
    handelToggle('trasntion')
    colorToggle('trans-btn')

    // const trasntion=document.getElementById('trasnactions')
    // console.log()






})

document.getElementById('trans-btn').addEventListener('click',function(){

  

const transcationContiner = document.getElementById('transactions')


// transcationContiner.innerHTML = ""

for(const data of transactionData){
    const div = document.createElement('div')

    div.innerHTML = `
    <div class="bg-white rounded-xl p-3 flex items-center justify-between">
        <div class="flex items-center">
            <div class="p-3 rounded-full bg-[#f4f5f7]">
                <img src="./assets/wallet1.png">
            </div>
            <div class="ml-3">
                <h1>${data.name}</h1>
                <p>${data.date}</p>
            </div>
        </div>
        <i class="fa-solid fa-ellipsis-vertical"></i>
    </div>
    `

transcationContiner.appendChild(div)
}

})


// cashout

document.getElementById('btn-with').addEventListener('click',function(e){
    e.preventDefault()


   const agent=parseInt(document.getElementById('out-agent').value)

    
    const amount=getInputNumber('out-amount')
    const key=parseInt(document.getElementById('out-pin').value)
    const avabile = getInnerText('aveavile-balance')

    if(amount<=0 || amount>avabile){
        alert('invalid amount')
        return;
    }

   const update=avabile-amount
     setInnerText(update)


     const data={
    name:'cash out',
    date:new Date().toLocaleTimeString()

}

transactionData.push(data)

})


