// Create Vue app
const { createApp, ref, computed, onMounted, watch } = Vue;

const app = createApp({
    setup() {
        const locations = ref([]);
        const searchQuery = ref('');
        const selectedKelurahan = ref('');
        const selectedLocation = ref(null);
        const showModal = ref(false);
        const showCrudForm = ref(false);
        const isEditing = ref(false);
        const currentMinimarket = ref({
            id: null,
            name: '',
            address: '',
            kelurahan: '',
            latitude: -6.9833, // Default Semarang coordinate
            longitude: 110.4167,
            type: 'Minimarket',
            products: [],
            opening_hours: '',
            contact: ''
        });
        const productInput = ref('');
        let map = null;

        // Create markers for each location
        const markers = ref([]);

        // Fetch minimarket data from API
        const fetchMinimarkets = async () => {
            try {
                const response = await fetch('/api/minimarkets');
                const data = await response.json();
                locations.value = data;
            } catch (error) {
                console.error('Error fetching minimarket data:', error);
            }
        };

        onMounted(async () => {
            // Fetch data from API
            await fetchMinimarkets();

            // Initialize the map centered on Semarang after the DOM is ready
            map = L.map('map').setView([-6.9833, 110.4167], 13); // Coordinates for Semarang

            // Add OpenStreetMap tiles
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(map);

            // Initialize markers on the map
            locations.value.forEach(location => {
                const marker = L.marker(location.coordinates)
                    .addTo(map)
                    .bindPopup(`<b>${location.name}</b><br>${location.address}<br>Products: ${location.products.join(', ')}<br>Hours: ${location.opening_hours}<br>Contact: ${location.contact}`);

                // Store marker reference for later use
                marker.locationId = location.id;
                marker.locationData = location; // Store location data for filtering

                // Add click event to show detailed modal
                marker.on('click', () => {
                    selectedLocation.value = location;
                    showModal.value = true;
                });

                markers.value.push(marker);
            });

            // Initially show all markers
            updateMarkersVisibility(locations.value);

            // Add event listener to handle map zoom/move events to maintain filter state
            map.on('zoomend moveend', () => {
                // Reapply visibility based on current filter after map interaction
                const currentFilteredLocations = filteredLocations.value;
                updateMarkersVisibility(currentFilteredLocations);
            });
        });

        // Computed property to filter locations based on search query and selected kelurahan
        const filteredLocations = computed(() => {
            let result = locations.value;

            // Apply search filter
            if (searchQuery.value) {
                const query = searchQuery.value.toLowerCase();
                result = result.filter(location =>
                    location.name.toLowerCase().includes(query) ||
                    location.address.toLowerCase().includes(query) ||
                    location.kelurahan.toLowerCase().includes(query) ||
                    location.products.some(product => product.toLowerCase().includes(query))
                );
            }

            // Apply kelurahan filter
            if (selectedKelurahan.value) {
                result = result.filter(location =>
                    location.kelurahan === selectedKelurahan.value
                );
            }

            // Update markers visibility based on filtered results
            updateMarkersVisibility(result);

            return result;
        });

        // Computed property for unique kelurahan
        const uniqueKelurahan = computed(() => {
            const kelurahanSet = new Set(locations.value.map(loc => loc.kelurahan));
            return Array.from(kelurahanSet);
        });

        // Computed property for statistics
        const stats = computed(() => {
            return {
                totalLocations: locations.value.length,
                uniqueKelurahan: uniqueKelurahan.value.length,
                popularProducts: getPopularProducts()
            };
        });

        // Function to update markers visibility based on filtered results
        function updateMarkersVisibility(filteredLocations) {
            if (!map) return; // Wait until map is initialized

            // Hide all markers first
            markers.value.forEach(marker => {
                if (map.hasLayer(marker)) {
                    map.removeLayer(marker);
                }
            });

            // Show only markers that match the filter
            filteredLocations.forEach(location => {
                const marker = markers.value.find(m => m && m.locationId === location.id);
                if (marker && !map.hasLayer(marker)) {
                    map.addLayer(marker);
                }
            });
        }

        // Function to get popular products
        function getPopularProducts() {
            const productCount = {};
            locations.value.forEach(location => {
                location.products.forEach(product => {
                    productCount[product] = (productCount[product] || 0) + 1;
                });
            });

            // Sort products by count
            return Object.entries(productCount)
                .sort((a, b) => b[1] - a[1])
                .slice(0, 5) // Top 5 products
                .map(item => ({ name: item[0], count: item[1] }));
        }

        // Function to center map on a specific location
        const centerMapOnLocation = (location) => {
            if (map) {
                map.setView(location.coordinates, 15);

                // Find and open the popup for the selected location
                const marker = markers.value.find(m => m && m.locationId === location.id);
                if (marker) {
                    marker.openPopup();
                }
            }
        };

        // Function to reset filters
        const resetFilters = () => {
            searchQuery.value = '';
            selectedKelurahan.value = '';
        };

        // Watch for changes in currentMinimarket to update productInput
        watch(currentMinimarket, () => {
            if (currentMinimarket.value.products && Array.isArray(currentMinimarket.value.products)) {
                productInput.value = currentMinimarket.value.products.join(', ');
            }
        }, { deep: true });

        // Function to reset form
        const resetForm = () => {
            currentMinimarket.value = {
                id: null,
                name: '',
                address: '',
                kelurahan: '',
                latitude: -6.9833,
                longitude: 110.4167,
                type: 'Minimarket',
                products: [],
                opening_hours: '',
                contact: ''
            };
            productInput.value = '';
        };

        // Function to create a new minimarket
        const createMinimarket = async () => {
            // Parse products from comma-separated string
            const productsArray = productInput.value
                ? productInput.value.split(',').map(p => p.trim()).filter(p => p)
                : [];

            const newMinimarket = {
                ...currentMinimarket.value,
                products: productsArray
            };

            try {
                const response = await fetch('/api/minimarkets', {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(newMinimarket)
                });

                if (response.ok) {
                    const result = await response.json();
                    locations.value.push(result);
                    showCrudForm.value = false;
                    resetForm();
                    // Refresh the map
                    refreshMap();
                } else {
                    console.error('Error creating minimarket:', await response.text());
                }
            } catch (error) {
                console.error('Error creating minimarket:', error);
            }
        };

        // Function to edit a minimarket
        const editMinimarket = (location) => {
            currentMinimarket.value = { ...location };
            isEditing.value = true;
            showCrudForm.value = true;
        };

        // Function to update a minimarket
        const updateMinimarket = async () => {
            // Parse products from comma-separated string
            const productsArray = productInput.value
                ? productInput.value.split(',').map(p => p.trim()).filter(p => p)
                : [];

            const updatedMinimarket = {
                ...currentMinimarket.value,
                products: productsArray
            };

            try {
                const response = await fetch(`/api/minimarkets/${currentMinimarket.value.id}`, {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(updatedMinimarket)
                });

                if (response.ok) {
                    const result = await response.json();
                    const index = locations.value.findIndex(m => m.id === result.id);
                    if (index !== -1) {
                        locations.value[index] = result;
                    }
                    showCrudForm.value = false;
                    resetForm();
                    // Refresh the map
                    refreshMap();
                } else {
                    console.error('Error updating minimarket:', await response.text());
                }
            } catch (error) {
                console.error('Error updating minimarket:', error);
            }
        };

        // Function to delete a minimarket
        const deleteMinimarket = async (id) => {
            if (confirm('Are you sure you want to delete this minimarket?')) {
                try {
                    const response = await fetch(`/api/minimarkets/${id}`, {
                        method: 'DELETE'
                    });

                    if (response.ok) {
                        locations.value = locations.value.filter(m => m.id !== id);
                        // Refresh the map
                        refreshMap();
                    } else {
                        console.error('Error deleting minimarket:', await response.text());
                    }
                } catch (error) {
                    console.error('Error deleting minimarket:', error);
                }
            }
        };

        // Function to confirm delete (for use in the form)
        const confirmDeleteMinimarket = async (id) => {
            if (confirm('Are you sure you want to delete this minimarket?')) {
                try {
                    const response = await fetch(`/api/minimarkets/${id}`, {
                        method: 'DELETE'
                    });

                    if (response.ok) {
                        locations.value = locations.value.filter(m => m.id !== id);
                        showCrudForm.value = false;
                        resetForm();
                        // Refresh the map
                        refreshMap();
                    } else {
                        console.error('Error deleting minimarket:', await response.text());
                    }
                } catch (error) {
                    console.error('Error deleting minimarket:', error);
                }
            }
        };

        // Function to edit minimarket from modal
        const editMinimarketFromModal = (location) => {
            currentMinimarket.value = { ...location };
            isEditing.value = true;
            showCrudForm.value = true;
            closeModal(); // Close the detail modal
        };

        // Function to delete minimarket from modal
        const deleteMinimarketFromModal = async (id) => {
            if (confirm('Are you sure you want to delete this minimarket?')) {
                try {
                    const response = await fetch(`/api/minimarkets/${id}`, {
                        method: 'DELETE'
                    });

                    if (response.ok) {
                        locations.value = locations.value.filter(m => m.id !== id);
                        closeModal(); // Close the detail modal
                        // Refresh the map
                        refreshMap();
                    } else {
                        console.error('Error deleting minimarket:', await response.text());
                    }
                } catch (error) {
                    console.error('Error deleting minimarket:', error);
                }
            }
        };

        // Function to refresh the map
        const refreshMap = () => {
            // Clear existing markers
            markers.value.forEach(marker => {
                if (map && map.hasLayer(marker)) {
                    map.removeLayer(marker);
                }
            });
            markers.value = [];

            // Create new markers
            locations.value.forEach(location => {
                const marker = L.marker(location.coordinates)
                    .addTo(map)
                    .bindPopup(`<b>${location.name}</b><br>${location.address}<br>Products: ${location.products.join(', ')}<br>Hours: ${location.opening_hours}<br>Contact: ${location.contact}`);

                // Store marker reference for later use
                marker.locationId = location.id;
                marker.locationData = location; // Store location data for filtering

                // Add click event to show detailed modal
                marker.on('click', () => {
                    selectedLocation.value = location;
                    showModal.value = true;
                });

                markers.value.push(marker);
            });

            // Update markers visibility based on current filter
            updateMarkersVisibility(filteredLocations.value);
        };

        // Function to close the modal
        const closeModal = () => {
            showModal.value = false;
            selectedLocation.value = null;
        };

        return {
            locations,
            filteredLocations,
            uniqueKelurahan,
            stats,
            searchQuery,
            selectedKelurahan,
            selectedLocation,
            showModal,
            showCrudForm,
            isEditing,
            currentMinimarket,
            productInput,
            centerMapOnLocation,
            resetFilters,
            closeModal,
            resetForm,
            createMinimarket,
            editMinimarket,
            updateMinimarket,
            deleteMinimarket,
            confirmDeleteMinimarket,
            editMinimarketFromModal,
            deleteMinimarketFromModal
        };
    }
});

// Mount the app
app.mount('#app');