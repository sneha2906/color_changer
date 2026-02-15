const colors=["red","blue","green","yellow","pink","orange"];
const button= document.getElementById("btn");
button.addEventListener("click", function(){
    const randomIndex=Math.floor(Math.random()*colors.length);
    document.body.style.backgroundColor=colors[randomIndex];
});