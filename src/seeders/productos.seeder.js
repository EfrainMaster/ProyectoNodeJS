import db from "../config/firebase.js";

import { collection, addDoc } from "firebase/firestore";

const productsCollection = collection(db, "products");

const productsSeeders = [
  { title: "Mouse Inalambrico Logitech M185", description: "Mouse compacto, cómodo y de larga duración de batería.", price: 12.99, stock: 40 },
  { title: "Teclado Mecánico Redragon Kumara", description: "Teclado mecánico tenkeyless con retroiluminación roja.", price: 39.9, stock: 18 },
  { title: "Monitor Samsung 24 Pulgadas FHD", description: "Pantalla IPS Full HD ideal para trabajo y estudio diario.", price: 149.99, stock: 12 },
  { title: "Audífonos Bluetooth JBL Tune 510BT", description: "Audífonos inalámbricos con buen sonido y batería duradera.", price: 55, stock: 25 },
  { title: "Disco SSD Kingston 480GB", description: "Unidad SSD para acelerar arranque y carga de aplicaciones.", price: 34.5, stock: 30 },
  { title: "Webcam Logitech C270", description: "Cámara HD para videollamadas y streaming básico.", price: 24.99, stock: 22 },
  { title: "Base Refrigerante para Laptop 15''", description: "Base con ventiladores para reducir temperatura en portátiles.", price: 19.5, stock: 35 },
  { title: "Microfono USB Blue Snowball", description: "Micrófono USB para podcast y streaming con buena captura.", price: 89.99, stock: 10 },
  { title: "Auriculares Gaming HyperX Cloud II", description: "Auriculares con sonido envolvente y micrófono desmontable.", price: 99.99, stock: 8 },
  { title: "Tarjeta MicroSD SanDisk 128GB", description: "Almacenamiento extra para cámaras y móviles.", price: 18.75, stock: 60 },
  { title: "Fuente ATX 650W 80+ Bronze", description: "Fuente eficiente y estable para PCs de escritorio.", price: 59.9, stock: 14 },
  { title: "Placa Madre ASUS B450", description: "Placa para procesadores AMD con múltiples ranuras de expansión.", price: 84.5, stock: 7 },
  { title: "Procesador AMD Ryzen 5 3600", description: "CPU de 6 núcleos para gaming y trabajo multitarea.", price: 199.99, stock: 9 },
  { title: "Memoria RAM 16GB DDR4 3200MHz", description: "Kit de 16GB para mejorar rendimiento en multitasking.", price: 74.99, stock: 20 },
  { title: "SSD NVMe 1TB Western Digital", description: "Alto rendimiento para juegos y edición de vídeo.", price: 109.99, stock: 11 },
  { title: "Gabinete Mid Tower con RGB", description: "Gabinete con ventilación y panel lateral de vidrio.", price: 49.99, stock: 16 },
  { title: "Router WiFi AC1200", description: "Router dual-band para redes domésticas rápidas.", price: 39.0, stock: 27 },
  { title: "Smartwatch Xiaomi Mi Band 6", description: "Pulsera inteligente con monitor de actividad y notificaciones.", price: 34.99, stock: 50 },
  { title: "Cargador USB-C 65W", description: "Cargador rápido para laptops y móviles compatibles.", price: 29.5, stock: 33 },
  { title: "Soporte VESA para Monitor", description: "Brazo articulado para ajustar altura e inclinación.", price: 25.0, stock: 21 },
  { title: "Cable HDMI 2.0 2m", description: "Cable para video 4K y audio de alta calidad.", price: 8.99, stock: 120 },
  { title: "SSD Externo 500GB Seagate", description: "Almacenamiento portátil y resistente para backups.", price: 59.99, stock: 18 },
  { title: "Impresora Multifuncional HP", description: "Impresora, escáner y copiadora para uso doméstico.", price: 129.99, stock: 6 },
  { title: "Silla Gaming ergonómica", description: "Silla con soporte lumbar para largas sesiones.", price: 189.9, stock: 5 },
  { title: "Monitor Curvo 27'' 144Hz", description: "Monitor para gaming con alta tasa de refresco.", price: 279.0, stock: 4 },
  { title: "Mousepad XL con base antideslizante", description: "Superficie amplia para teclado y mouse.", price: 12.0, stock: 70 },
  { title: "Hub USB 3.0 7 Puertos", description: "Expansor de puertos USB para periféricos.", price: 22.5, stock: 24 },
  { title: "Cable Ethernet Cat6 5m", description: "Cable de red de alta velocidad para conexiones estables.", price: 6.5, stock: 80 },
  { title: "Soporte para Auriculares con RGB", description: "Soporte con iluminación para organizar auriculares.", price: 14.99, stock: 40 },
  { title: "Soporte Ajustable para Laptop", description: "Soporte plegable para elevar y mejorar la ventilación del portátil.", price: 17.5, stock: 45 },
];

const createProducts = async () => {
  console.log(`Starting to add ${productsSeeders.length} products...`);
  let added = 0;
  for (const product of productsSeeders) {
    await addDoc(productsCollection, product);
    added++;
    console.log(`Added ${added}/${productsSeeders.length}: ${product.title}`);
  }
  console.log(`Finished adding ${added} products.`);
};

createProducts().catch((err) => {
  console.error("Error adding products:", err);
});
