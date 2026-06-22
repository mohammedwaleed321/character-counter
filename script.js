const count_displayer = document.getElementById("count-displayer");
const typing_area = document.getElementById("typing-area");
typing_area.addEventListener("input", function() {
    let area_value = typing_area.value;
    let no_spaces = typing_area.value.replace(/\s+/g, "");
    count_displayer.textContent = no_spaces.length;                               
});