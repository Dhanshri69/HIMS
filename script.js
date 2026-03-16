/* MOBILE MENU */
function toggleMenu(){
    document.getElementById("menu").classList.toggle("active")
}

/* CHATBOT */
function toggleChat(){
    const chat = document.getElementById("chatBody")

    if(chat.style.display === "block"){
        chat.style.display = "none"
    } else {
        chat.style.display = "block"
    }
}

/* CHAT MESSAGE */
function handleChat(e){
    if(e.key === "Enter"){
        const input = document.getElementById("chatInput")
        const msg = input.value
        if(msg === "") return

        const chatMessages = document.getElementById("chatMessages")

        const user = document.createElement("p")
        user.innerText = "You: " + msg
        chatMessages.appendChild(user)

        const bot = document.createElement("p")

        if(msg.toLowerCase().includes("appointment")){
            bot.innerText = "Bot: You can book appointment using Book Appointment button."
        } else if(msg.toLowerCase().includes("price")){
            bot.innerText = "Bot: Plans start from ₹999 per month."
        } else {
            bot.innerText = "Bot: Thank you for contacting HIMS."
        }

        setTimeout(()=>{
            chatMessages.appendChild(bot)
        }, 500)

        input.value = ""
    }
}

/* SCROLL ANIMATION */
const reveals = document.querySelectorAll(".reveal")
window.addEventListener("scroll", ()=>{
    reveals.forEach(el=>{
        const top = el.getBoundingClientRect().top
        const windowHeight = window.innerHeight
        if(top < windowHeight - 100){
            el.style.opacity = "1"
            el.style.transform = "translateY(0)"
        }
    })
})

/* ROI CALCULATOR */
function calculateROI(){
    const patients = document.getElementById("patients").value
    const staff = document.getElementById("staff").value

    if(patients === "" || staff === ""){
        alert("Please enter values")
        return
    }

    const revenue = (patients*200*30) + (staff*500)
    document.getElementById("revenue").innerText = "₹" + Number(revenue).toLocaleString()
}

/* DEMO POPUP */
function openDemo(){
    document.getElementById("demoPopup").style.display = "flex"
}
function closeDemo(){
    document.getElementById("demoPopup").style.display = "none"
}

/* DEMO FORM (EmailJS removed) */
function submitDemo(){
    const name = document.getElementById("demoName").value
    const phone = document.getElementById("demoPhone").value
    const email = document.getElementById("demoEmail").value

    if(name === "" || phone === "" || email === ""){
        alert("Please fill all fields")
        return
    }

    const pattern = /^[0-9]{10}$/
    if(!pattern.test(phone)){
        alert("Enter valid 10 digit mobile number")
        return
    }

    alert("Demo request submitted successfully!")
    document.getElementById("demoPopup").style.display = "none"
}

/* APPOINTMENT POPUP */
function openForm(){
    document.getElementById("appointmentPopup").style.display = "flex"
}
function closeForm(){
    document.getElementById("appointmentPopup").style.display = "none"
}

/* APPOINTMENT FORM VALIDATION */
document.getElementById("appointmentForm").addEventListener("submit", function(e){
    e.preventDefault()
    const mobile = document.getElementById("mobile").value
    const pattern = /^[0-9]{10}$/

    if(!pattern.test(mobile)){
        alert("Please enter valid 10 digit mobile number")
        return
    }

    alert("Appointment Booked Successfully")
    this.reset()
    closeForm()
})
function reveal(){

    let reveals=document.querySelectorAll(".reveal")
    
    for(let i=0;i<reveals.length;i++){
    
    let windowHeight=window.innerHeight
    let elementTop=reveals[i].getBoundingClientRect().top
    let elementVisible=100
    
    if(elementTop < windowHeight - elementVisible){
    reveals[i].classList.add("active")
    }
    
    }
    
    }
    
    window.addEventListener("scroll",reveal)
    function animateCounter(id,end){

        let obj=document.getElementById(id)
        let start=0
        
        let timer=setInterval(()=>{
        
        start+=1
        obj.innerText=start
        
        if(start>=end){
        clearInterval(timer)
        }
        
        },20)
        
        }
        
        animateCounter("patients",120)
       
        animateCounter("appointments",48)
        animateCounter("revenue",250)
        function startPayment(){

            window.open("https://razorpay.com","_blank")
            
            }
            
            function sendSMS(){
            
            window.location.href="sms:+919999999999?body=Your hospital appointment reminder"
            
            }
            
            function sendEmail(){
                // Open Gmail compose in new tab
                const gmailUrl = "https://mail.google.com/mail/?view=cm&fs=1&to=patient@email.com&su=Medical Report&body=Your report is ready";
                
                window.open(gmailUrl, "_blank");
            
                // Show simple alert
                setTimeout(() => {
                    alert("Sent Mail Successfully");
                }, 500);
            }
            
            function uploadReport(input){

                if(input.files.length === 0){
                  alert("No file selected!");
                  return;
                }
              
                // Simulate file sent
                setTimeout(() => {
                  alert("File Sent Successfully ✅");
              
                  // Clear the input so user can upload again
                  input.value = "";
              
                }, 200); // 200ms delay for UX
              }

        