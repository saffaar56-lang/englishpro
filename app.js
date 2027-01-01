
// app.js

// Central array for Developer Apps
const developerApps = [
    {
        name: "آزمون‌یار دکتری",
        package: "com.azmoonyar.phdzaban",
        bazaarLink: "https://basalam.com/", // Placeholder as per example, usually bazaar
        myketLink: "https://myket.ir/",     // Placeholder
        // Example of structure:
        // bazaar: "http://bazaar.url",
        // myket: "http://myket.url"
    }
    // Space to add more apps:
    // {
    //     name: "Another App",
    //     package: "com.example.another",
    //     bazaar: "link",
    //     myket: "link"
    // }
];

function renderDeveloperApps() {
    const container = document.getElementById('developer-apps-list');
    if (!container) return;

    let html = '<ul class="app-list">';
    developerApps.forEach(app => {
        html += `<li class="app-item">
            <span class="app-name">${app.name}</span>
            <div class="app-links">
                ${app.bazaarLink ? `<a href="${app.bazaarLink}" target="_blank">بازار</a>` : ''}
                ${app.myketLink ? `<a href="${app.myketLink}" target="_blank">مایکت</a>` : ''}
            </div>
        </li>`;
    });
    html += '</ul>';
    container.innerHTML = html;
}

document.addEventListener('DOMContentLoaded', () => {
    renderDeveloperApps();
});
