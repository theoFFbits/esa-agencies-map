document.addEventListener("DOMContentLoaded", () => {
    // Center map roughly on Europe
    const map = L.map('map').setView([48.0, 10.0], 4);

    // Using OSM with CSS inversion from styles.css for a dark theme look
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 18,
    }).addTo(map);

    const tableBody = document.getElementById("table-body");
    const markers = {};
    let activeRow = null;

    // Custom Blue Dot Icon for Premium feel
    const accentIcon = L.divIcon({
        className: 'custom-icon',
        html: `<div style="width: 14px; height: 14px; background: #3b82f6; border-radius: 50%; box-shadow: 0 0 10px #3b82f6, 0 0 20px #3b82f6; border: 2px solid #fff;"></div>`,
        iconSize: [14, 14],
        iconAnchor: [7, 7],
        popupAnchor: [0, -10]
    });

    // Populate Map and Table
    esaAgencies.forEach((agencyObj, index) => {
        // 1. Add to Map
        const marker = L.marker([agencyObj.lat, agencyObj.lng], { icon: accentIcon }).addTo(map);
        
        const popupContent = `
            <div class="popup-title">${agencyObj.agency}</div>
            <div class="popup-desc">
                <strong>${agencyObj.city}, ${agencyObj.country}</strong><br>
                <div class="popup-address">${agencyObj.address}</div>
            </div>
        `;
        marker.bindPopup(popupContent);
        markers[index] = marker;

        // 2. Add to Table
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>${agencyObj.state}</td>
            <td class="td-agency">${agencyObj.agency}</td>
            <td>${agencyObj.city}</td>
            <td class="td-coords">${agencyObj.lat.toFixed(2)}, ${agencyObj.lng.toFixed(2)}</td>
        `;

        // 3. Add interactions
        tr.addEventListener("click", () => {
            // Remove active class from previous
            if (activeRow) activeRow.classList.remove("active");
            
            // Add active class to current
            tr.classList.add("active");
            activeRow = tr;

            // Pan map to location and open popup
            map.flyTo([agencyObj.lat, agencyObj.lng], 12, { animate: true, duration: 1.5 });
            marker.openPopup();
        });

        tableBody.appendChild(tr);
    });
});
