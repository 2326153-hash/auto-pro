document.addEventListener('DOMContentLoaded', function() {
    const carImage = document.getElementById('car-image');
    const colorSwatches = document.querySelectorAll('.color-swatches .swatch');

    // Mapeo de colores a los archivos de imagen correspondientes
    // Asegúrate de guardar tus imágenes con estos nombres exactos.
    const imageMap = {
        'red': 'título.png', // Muestra coche Rojo y Negro
        'gray': 'sin título.png',     // Coche Gris predeterminado
        'black': 'rico.png'   // Muestra coche Amarillo
    };

    colorSwatches.forEach(swatch => {
        swatch.addEventListener('click', function() {
            // Obtener el color del atributo data-color
            const selectedColor = this.getAttribute('data-color');
            
            // Actualizar la imagen del coche
            if (imageMap[selectedColor]) {
                carImage.src = imageMap[selectedColor];
                // Actualizar el alt text opcionalmente
                carImage.alt = `Mercedez Benz C300 2023 - Versión de color ${selectedColor}`;
            }

            // Actualizar el estado activo de las muestras
            colorSwatches.forEach(s => s.classList.remove('active'));
            this.classList.add('active');
        });
    });
});