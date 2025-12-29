// // Comprehensive data for minimarket locations in Semarang
// const minimarketData = [
//     {
//         id: 1,
//         name: "Indomaret Pemuddda",
//         address: "Jl. Pemuda No. 123, Semarang Tengah",
//         kelurahan: "Pemuda",
//         coordinates: [-6.9797, 110.4145],
//         type: "Minimarket",
//         products: ["Food", "Beverages", "Daily Essentials"],
//         opening_hours: "24 hours",
//         contact: "024-1234567"
//     },
//     {
//         id: 2,
//         name: "Alfamart Pandanaran",
//         address: "Jl. Pandanaran No. 45, Semarang Selatan",
//         kelurahan: "Pandanaran",
//         coordinates: [-6.9851, 110.4122],
//         type: "Minimarket",
//         products: ["Food", "Beverages", "Personal Care"],
//         opening_hours: "06:00-23:00",
//         contact: "024-2345678"
//     },
//     {
//         id: 3,
//         name: "Indomaret Simpang Lima",
//         address: "Jl. Pandanaran No. 30, Semarang Tengah",
//         kelurahan: "Simpang Lima",
//         coordinates: [-6.9811, 110.4118],
//         type: "Minimarket",
//         products: ["Food", "Beverages", "Household Items"],
//         opening_hours: "24 hours",
//         contact: "024-3456789"
//     },
//     {
//         id: 4,
//         name: "Circle K Gajahmada",
//         address: "Jl. Gajahmada No. 18, Semarang Tengah",
//         kelurahan: "Gajahmada",
//         coordinates: [-6.9805, 110.4056],
//         type: "Minimarket",
//         products: ["Food", "Beverages", "Fuel"],
//         opening_hours: "24 hours",
//         contact: "024-4567890"
//     },
//     {
//         id: 5,
//         name: "Alfamart MT Haryono",
//         address: "Jl. MT Haryono No. 89, Semarang Selatan",
//         kelurahan: "Karang Ayu",
//         coordinates: [-6.9880, 110.4180],
//         type: "Minimarket",
//         products: ["Food", "Beverages", "Daily Essentials"],
//         opening_hours: "06:00-23:00",
//         contact: "024-5678901"
//     },
//     {
//         id: 6,
//         name: "Indomaret Ahmad Yani",
//         address: "Jl. Ahmad Yani No. 201, Semarang Utara",
//         kelurahan: "Karang Tengah",
//         coordinates: [-6.9670, 110.4150],
//         type: "Minimarket",
//         products: ["Food", "Beverages", "Electronics"],
//         opening_hours: "24 hours",
//         contact: "024-6789012"
//     },
//     {
//         id: 7,
//         name: "Lawson Setiabudi",
//         address: "Jl. Setiabudi No. 55, Semarang Selatan",
//         kelurahan: "Setiabudi",
//         coordinates: [-6.9900, 110.4200],
//         type: "Minimarket",
//         products: ["Food", "Beverages", "Frozen Items"],
//         opening_hours: "07:00-22:00",
//         contact: "024-7890123"
//     },
//     {
//         id: 8,
//         name: "Alfamart Pandean Lamper",
//         address: "Jl. Pandean Lamper Raya No. 12, Semarang Selatan",
//         kelurahan: "Pandean Lamper",
//         coordinates: [-7.0000, 110.4100],
//         type: "Minimarket",
//         products: ["Food", "Beverages", "Household Items"],
//         opening_hours: "06:00-23:00",
//         contact: "024-8901234"
//     },
//     {
//         id: 9,
//         name: "Indomaret Semarang Baru",
//         address: "Jl. Sisingamangaraja No. 45, Semarang Utara",
//         kelurahan: "Tlogosari Kulon",
//         coordinates: [-6.9600, 110.4200],
//         type: "Minimarket",
//         products: ["Food", "Beverages", "Health Products"],
//         opening_hours: "24 hours",
//         contact: "024-9012345"
//     },
//     {
//         id: 10,
//         name: "Alfamart Sri Ratu",
//         address: "Jl. Sri Ratu No. 18, Semarang Tengah",
//         kelurahan: "Sri Ratu",
//         coordinates: [-6.9750, 110.4000],
//         type: "Minimarket",
//         products: ["Food", "Beverages", "Daily Essentials"],
//         opening_hours: "06:00-23:00",
//         contact: "024-0123456"
//     },
//     {
//         id: 11,
//         name: "Indomaret Wonosari",
//         address: "Jl. Wonosari Raya No. 102, Semarang Selatan",
//         kelurahan: "Wonosari",
//         coordinates: [-6.9950, 110.4050],
//         type: "Minimarket",
//         products: ["Food", "Beverages", "Household Items"],
//         opening_hours: "24 hours",
//         contact: "024-1230456"
//     },
//     {
//         id: 12,
//         name: "Alfamart Kaligawe",
//         address: "Jl. Kaligawe Raya No. 78, Semarang Utara",
//         kelurahan: "Kaligawe",
//         coordinates: [-6.9550, 110.4000],
//         type: "Minimarket",
//         products: ["Food", "Beverages", "Personal Care"],
//         opening_hours: "06:00-23:00",
//         contact: "024-2340567"
//     }
// ];

// // Function to get unique values for a property
// function getUniqueValues(data, property) {
//     const values = new Set(data.map(item => item[property]));
//     return Array.from(values);
// }

// // Function to get all unique kelurahan
// function getUniqueKelurahan(data) {
//     return getUniqueValues(data, 'kelurahan');
// }

// // Function to get all unique product types
// function getUniqueProducts(data) {
//     const allProducts = data.flatMap(item => item.products);
//     return [...new Set(allProducts)];
// }

// // Function to filter locations based on search query
// function filterLocations(data, query) {
//     if (!query) return data;
    
//     const lowerQuery = query.toLowerCase();
//     return data.filter(location => 
//         location.name.toLowerCase().includes(lowerQuery) || 
//         location.address.toLowerCase().includes(lowerQuery) ||
//         location.kelurahan.toLowerCase().includes(lowerQuery) ||
//         location.products.some(product => product.toLowerCase().includes(lowerQuery))
//     );
// }

// // Function to filter locations by kelurahan
// function filterByKelurahan(data, kelurahan) {
//     if (!kelurahan) return data;
//     return data.filter(location => location.kelurahan === kelurahan);
// }

// export {
//     minimarketData,
//     getUniqueKelurahan,
//     getUniqueValues,
//     getUniqueProducts,
//     filterLocations,
//     filterByKelurahan
// };