async function searchCountry(countryName) {
    const spinner = document.getElementById('loading-spinner');
    const countryInfo = document.getElementById('country-info');
    const borderingCountries = document.getElementById('bordering-countries');
    const errorMessage = document.getElementById('error-message');

    try {
        spinner.classList.remove('hidden');
        errorMessage.textContent = '';
        countryInfo.innerHTML = '';
        borderingCountries.innerHTML = '';

        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`);
        if (!response.ok) {
            throw new Error('Country not found');
        }

        const data = await response.json();
        const country = data[0];

        countryInfo.innerHTML = `
            <h2>${country.name.common}</h2>
            <p><strong>Capital:</strong> ${country.capital ? country.capital[0] : 'N/A'}</p>
            <p><strong>Population:</strong> ${country.population.toLocaleString()}</p>
            <p><strong>Region:</strong> ${country.region}</p>
            <img src="${country.flags.svg}" alt="${country.name.common} flag">
        `;

        if (country.borders) {
            for (let code of country.borders) {
                const borderResponse = await fetch(`https://restcountries.com/v3.1/alpha/${code}`);
                const borderData = await borderResponse.json();
                const neighbor = borderData[0];

                borderingCountries.innerHTML += `
                    <div>
                        <p>${neighbor.name.common}</p>
                        <img src="${neighbor.flags.svg}" alt="${neighbor.name.common} flag">
                    </div>
                `;
            }
        }

    } catch (error) {
        errorMessage.textContent = 'Unable to fetch country data.';
    } finally {
        spinner.classList.add('hidden');
    }
}

document.getElementById('search-btn').addEventListener('click', () => {
    const country = document.getElementById('country-input').value;
    searchCountry(country);
});

document.getElementById('country-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const country = document.getElementById('country-input').value;
        searchCountry(country);
    }
}); 