// Tambah barang
function tambahBarang() {
    let container = document.getElementById("barangContainer");

    let div = document.createElement("div");
    div.classList.add("barang-item");

    div.innerHTML = `
        <select name="barang[]">
            <option value="">Pilih barang...</option>
            <option>Kertas HVS A4 (rim)</option>
            <option>Kertas HVS F4 (rim)</option>
            <option>Tinta Printer Hitam (btl)</option>
            <option>Tinta Printer Warna (btl)</option>
            <option>Pulpen Hitam</option>
            <option>Pensil 2B</option>
            <option>Map Plastik</option>
            <option>Stapler</option>
        </select>

        <button type="button" onclick="kurang(this)">-</button>
        <span>1</span>
        <button type="button" onclick="tambah(this)">+</button>
        <button type="button" onclick="hapus(this)">X</button>
    `;

    container.appendChild(div);
}

function tambah(btn){
    let span = btn.previousElementSibling;
    span.innerText = parseInt(span.innerText) + 1;
}

function kurang(btn){
    let span = btn.nextElementSibling;
    if(span.innerText > 1){
        span.innerText--;
    }
}

function hapus(btn){
    btn.parentElement.remove();
}

// Signature
let canvas = document.getElementById("signaturePad");
let ctx = canvas.getContext("2d");
let drawing = false;

canvas.addEventListener("mousedown", () => drawing = true);
canvas.addEventListener("mouseup", () => drawing = false);

canvas.addEventListener("mousemove", draw);

function draw(e){
    if(!drawing) return;
    ctx.lineWidth = 2;
    ctx.lineCap = "round";

    ctx.lineTo(e.offsetX, e.offsetY);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(e.offsetX, e.offsetY);
}

function clearSign(){
    ctx.clearRect(0, 0, canvas.width, canvas.height);
}

// Submit
document.getElementById("formBMN").addEventListener("submit", function(e){
    e.preventDefault();

    let formData = new FormData(this);

    let signature = canvas.toDataURL();
    formData.append("signature", signature);

    fetch("simpan.php", {
        method: "POST",
        body: formData
    })
    .then(res => res.text())
    .then(data => {
        alert("Data berhasil disimpan!");
        location.reload();
    });
});