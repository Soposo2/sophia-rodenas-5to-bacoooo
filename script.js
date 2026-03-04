const generateBtn = document.getElementById("generateBtn");
const fotoInput = document.getElementById("foto");
const preview = document.getElementById("previewFoto");

// Vista previa
fotoInput.addEventListener("change", function() {
    const file = this.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = e => {
            preview.src = e.target.result;
            preview.style.display = "block";
        };
        reader.readAsDataURL(file);
    }
});

generateBtn.addEventListener("click", function() {

    const fotoFile = fotoInput.files[0];

    if (fotoFile) {
        const reader = new FileReader();
        reader.onload = e => generarPDF(e.target.result);
        reader.readAsDataURL(fotoFile);
    } else {
        generarPDF(null);
    }
});

function generarPDF(fotoBase64) {

    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const pais = document.getElementById("pais").value;
    const telefono = document.getElementById("telefono").value;
    const perfil = document.getElementById("perfil").value;
    const experiencia = document.getElementById("experiencia").value;
    const educacion = document.getElementById("educacion").value;

    // Header
    doc.setFillColor(20,20,20);
    doc.rect(0, 0, 210, 40, "F");

    doc.setTextColor(255,255,255);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(22);
    doc.text(nombre, 20, 25);

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    doc.text(email + " | " + pais + " " + telefono, 20, 33);

    if (fotoBase64) {
        doc.addImage(fotoBase64, "JPEG", 160, 10, 30, 30);
    }

    let y = 55;

    // PERFIL
    doc.setTextColor(0,0,0);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Perfil Profesional", 20, y);

    y += 8;

    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    let perfilTexto = doc.splitTextToSize(perfil, 170);
    doc.text(perfilTexto, 20, y);

    y += perfilTexto.length * 6 + 10;

    // EXPERIENCIA
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Experiencia Laboral", 20, y);

    y += 8;

    doc.setFont("helvetica", "normal");  // 🔧 CORREGIDO
    doc.setFontSize(11);
    let expTexto = doc.splitTextToSize(experiencia, 170);
    doc.text(expTexto, 20, y);

    y += expTexto.length * 6 + 10;

    // EDUCACIÓN
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.text("Educación", 20, y);

    y += 8;

    doc.setFont("helvetica", "normal");  // 🔧 CORREGIDO
    doc.setFontSize(11);
    let eduTexto = doc.splitTextToSize(educacion, 170);
    doc.text(eduTexto, 20, y);

    doc.save("CV_Profesional.pdf");
}