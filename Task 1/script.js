const companies = [
    {
        id: 4,
        companyName: "Tokyo Traders",
        contactName: "Yoshi Nagase",
        contactTitle: "Marketing Manager"
    },
    {
        id: 5,
        companyName: "Cooperativa de Quesos 'Las Cabras'",
        contactName: "Antonio del Valle Saavedra",
        contactTitle: "Export Administrator"
    },
    {
        id: 6,
        companyName: "Mayumi's",
        contactName: "Mayumi Ohno",
        contactTitle: "Marketing Representative"
    },
    {
        id: 7,
        companyName: "Pavlova Ltd.",
        contactName: "Ian Devling",
        contactTitle: "Marketing Manager"
    },
    {
        id: 8,
        companyName: "Specialty Biscuits Ltd.",
        contactName: "Peter Wilson",
        contactTitle: "Sales Representative"
    },
    {
        id: 9,
        companyName: "PB Knäckebröd AB",
        contactName: "Lars Peterson",
        contactTitle: "Sales Agent"
    },
    {
        id: 10,
        companyName: "Refrescos Americanas LTDA",
        contactName: "Carlos Diaz",
        contactTitle: "Marketing Manager"
    }
];

function renderCards() {
    const container = document.getElementById('cardsContainer');
    
    companies.forEach(company => {
        const col = document.createElement('div');
        col.className = 'col-12 col-md-6 col-lg-4';
        
        col.innerHTML = `
            <div class="company-card position-relative">
                <div class="card-id">${company.id}</div>
                <h3 class="company-name">${company.companyName}</h3>
                <div class="contact-info">
                    <div class="info-row">
                        <span class="info-label">Ad:</span>
                        <span class="info-value">${company.contactName}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">Vəzifə:</span>
                        <span class="info-value">${company.contactTitle}</span>
                    </div>
                </div>
            </div>
        `;
        
        container.appendChild(col);
    });
}

renderCards();