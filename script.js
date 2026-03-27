document.getElementById('btn-login').addEventListener('click',function(){
   const mobileNumber=123457;
   const pinNumber=1234;

   const mobileNumberValue=document.getElementById('number').value;
   const mobileNumberValueCon=parseInt(mobileNumberValue);

   const pinNumberValue=document.getElementById('pin').value;
   const pinNumberValueCon=parseInt(pinNumberValue);

   if(mobileNumberValueCon === mobileNumber && pinNumberValueCon === pinNumber){
    window.location.href='./home.html'
   }
   else{
   alert('invalid')
   }
})