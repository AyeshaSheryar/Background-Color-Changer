function changeColor() {
    let letters = '0123456789ABCDEF';
    let color = '#'; //  #87645F is a color code
    for (let i = 0; i < 6; i++)//i <6 means choose any 6 characters from ATO F AND 0-9
 {
      color += letters[Math.floor(Math.random() * 16)];
      //console.log(color);
    }
    return color;
}
document.getElementById('changeColorBtn').addEventListener('click', () => {
    const colorChanger = changeColor();
    document.body.style.backgroundColor = colorChanger;
    document.getElementById('heading').style.color = colorChanger; 
});
