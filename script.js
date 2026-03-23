function goToPage(pageNumber) {
            
    document.querySelectorAll('.page').forEach(page => {
    page.classList.remove('active');
    });
           
    document.getElementById('page' + pageNumber).classList.add('active');
    }

    
let nakScale = 1;
let taknakScale = 1;

function handleChoice(choice) {
    const nakBtn = document.getElementById('btn-nak');
    const taknakBtn = document.getElementById('btn-taknak');

    if (choice === 'nak') {
        
        nakBtn.style.transform = `scale(${nakScale + 0.3})`;
        
        setTimeout(() => {
            goToPage(3);
            
            nakScale = 1;
            taknakScale = 1;
            nakBtn.style.transform = `scale(1)`;
            taknakBtn.style.transform = `scale(1)`;
            taknakBtn.style.display = 'inline-block'; 
        }, 300);

    } else if (choice === 'taknak') {
        
        taknakScale -= 0.2;
        nakScale += 0.2;

        if (taknakScale <= 0) {
            taknakBtn.style.display = 'none';

        } else {
            taknakBtn.style.transform = `scale(${taknakScale})`;
        }
        
        nakBtn.style.transform = `scale(${nakScale})`;
    }
}
        
function sendWhatsapp() {
    
    const message = document.getElementById('waMessage').value;
    const noTel = "60179584720"; 
    
    if (message.trim() === "") {
        alert("Tulis la sikit :v");
        return;
    }

    const link = `https://wa.me/${noTel}?text=${encodeURIComponent(message)}`;
    window.open(link, '_blank');
}